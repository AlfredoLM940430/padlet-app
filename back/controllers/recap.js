const express = require('express');
const { ReporteSocios } = require('../models/MetaSocios');
const { ReporteCartera } = require('../models/MetaCredito');
const { ReporteCaptacion } = require('../models/MetaCaptacion');
const Sucursal  = require('../models/Sucursal');

const toNum = (val) => {
    if (val === null || val === undefined) return 0;
    const raw = val?.$numberDecimal ?? val?.toString?.() ?? val;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
};

// Normaliza "01" -> 1, "18" -> 18, 1 -> 1
const normCodigo = (codigo) => Number(String(codigo ?? '').trim());

const redondear = (n) => Number(n.toFixed(2));

const FACTOR_META = 0.9;
const CAMPOS = ['partes', 'carteraTotal', 'carteraVencido', 'captacionTotal'];
const CAMPOS_META = ['credito', 'captacion', 'socios', 'vencido'];

// Relación entre el nombre en metas/metas90 y el campo en incremento
const META_A_CAMPO = {
    credito: 'carteraTotal',
    captacion: 'captacionTotal',
    socios: 'partes',
    vencido: 'carteraVencido',
};

const enCeros = (campos) => Object.fromEntries(campos.map((c) => [c, 0]));
const aplicarFactor = (metas) =>
    Object.fromEntries(CAMPOS_META.map((c) => [c, metas[c] * FACTOR_META]));

/* ---------- Fechas (todo como 'YYYY-MM-DD' en UTC) ---------- */
const aIso = (fecha) => new Date(fecha).toISOString().slice(0, 10);
const aDate = (iso) => new Date(`${iso}T00:00:00.000Z`);

const sumarDias = (iso, dias) => {
    const d = aDate(iso);
    d.setUTCDate(d.getUTCDate() + dias);
    return aIso(d);
};

const inicioMes = (iso) => `${iso.slice(0, 7)}-01`;

const finMes = (iso) => {
    const [anio, mes] = iso.split('-').map(Number);
    return aIso(new Date(Date.UTC(anio, mes, 0)));
};

const hoyMexico = () =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date());

// Fecha del mes anterior contra la que se compara
const corteAnterior = (iso) => {
    const finAnterior = sumarDias(inicioMes(iso), -1);
    const mesCerrado = iso.slice(0, 7) < hoyMexico().slice(0, 7);

    if (iso === finMes(iso)) return finAnterior;
    if (mesCerrado && iso >= sumarDias(finMes(iso), -3)) return finAnterior;

    const dia = iso.slice(8) < finAnterior.slice(8) ? iso.slice(8) : finAnterior.slice(8);
    return `${finAnterior.slice(0, 8)}${dia}`;
};

/* ---------- Consultas ---------- */
// Último reporte entre "desde" y "hasta" (ambos incluidos)
const buscarUltimo = (Modelo, campo, convertir, desde, hasta) => {
    const rango = { $lt: convertir(sumarDias(hasta, 1)) };
    if (desde) rango.$gte = convertir(desde);

    return Modelo.findOne({ [campo]: rango }, { [campo]: 1, registros: 1, _id: 0 })
        .sort({ [campo]: -1 })
        .lean();
};

const obtenerPar = async (Modelo, campo, convertir, desde, hasta) => {
    const actual = await buscarUltimo(Modelo, campo, convertir, desde, hasta);
    if (!actual) {
        return { actual: null, anterior: null, fecha: null, fechaAnterior: null, base: null, dias: null };
    }

    const fecha = aIso(actual[campo]);
    const limite = corteAnterior(fecha);

    // 1) Mismo día (o el más cercano antes) del mes anterior
    let anterior = await buscarUltimo(Modelo, campo, convertir, inicioMes(limite), limite);
    let base = anterior ? 'mismo_dia' : null;

    // 2) Si no hay, el último reporte antes del mes actual (cierre)
    if (!anterior) {
        anterior = await buscarUltimo(Modelo, campo, convertir, null, sumarDias(inicioMes(fecha), -1));
        base = anterior ? 'cierre' : null;
    }

    const fechaAnterior = anterior ? aIso(anterior[campo]) : null;
    const dias = fechaAnterior ? (aDate(fecha) - aDate(fechaAnterior)) / 86400000 : null;

    return { actual, anterior, fecha, fechaAnterior, base, dias };
};

const sinDatos = (fila, m) => {
    const campo = META_A_CAMPO[m];
    return !fila.metas?.[m] || (!fila[campo] && !fila.anterior?.[campo]);
};

const calcularBonosPorGrupo = (sucursales) => {
    const enFalso = () => Object.fromEntries(CAMPOS_META.map((m) => [m, false]));

    // 1. Quién cumplió cada meta (vencido al 100%, los demás al 90%)
    const evaluadas = sucursales.map((s) => {
        const cumplidas = enFalso();

        for (const m of CAMPOS_META) {
            const inc = s.incremento?.[META_A_CAMPO[m]];
            const meta = m === 'vencido' ? s.metas?.[m] : s.metas90?.[m];
            //if (inc === null || inc === undefined || meta === null || meta === undefined) continue;
            if (inc === null || inc === undefined || sinDatos(s, m)) continue;

            cumplidas[m] = m === 'vencido' ? inc <= meta : inc >= meta;
        }

        return { s, grupo: s.grupo ?? 'sin_grupo', cumplidas, liderEn: enFalso() };
    });

    // 2. Líder: el mejor de su grupo SOLO entre los que cumplieron ese rubro
    for (const m of CAMPOS_META) {
        const campo = META_A_CAMPO[m];
        const signo = m === 'vencido' ? -1 : 1; // en vencido gana la mayor reducción

        const candidatas = evaluadas.filter(
            (e) => e.cumplidas[m] && signo * e.s.incremento[campo] > 0
        );

        for (const e of candidatas) {
            e.liderEn[m] = candidatas
                .filter((o) => o.grupo === e.grupo)
                .every((o) => signo * e.s.incremento[campo] >= signo * o.s.incremento[campo]);
        }
    }

    // 3. Repartir el bono: un solo 20% (o 10%), las demás metas cumplidas 5%
    for (const { s, cumplidas, liderEn } of evaluadas) {
        const rubroLider = CAMPOS_META.find((m) => liderEn[m]);
        const desglose = { credito: 0, captacion: 0, socios: 0, vencido: 0 };
        
        // const rubroPrincipal = rubroLider ?? CAMPOS_META.find((m) => cumplidas[m]);
        // for (const m of CAMPOS_META) {
        //     if (!cumplidas[m]) continue;
        //     desglose[m] = m === rubroPrincipal ? (rubroLider ? 20 : 10) : 5;
        // }
        
        const totalCumplidas = Object.values(cumplidas).filter(Boolean).length;

        for (const m of CAMPOS_META) {
            if (!cumplidas[m]) continue;

            if (rubroLider) {
                desglose[m] = m === rubroLider ? 20 : 5;
            } else {
                desglose[m] = totalCumplidas === 1 ? 10 : 5;
            }
        }

        s.bonos = {
            liderEn,
            totalPorcentaje: Object.values(desglose).reduce((a, b) => a + b, 0),
            metasCumplidas: Object.values(cumplidas).filter(Boolean).length,
            cumplidas,
            desglose,
        };
    }
};

const getRecap = async (req, res = express.response) => {
    try {
        // ?mes=2026-11  |  ?fechaCorte=2026-12-15  |  ?ordenarPor=carteraTotal  |  sin nada = lo más reciente
        const { fechaCorte, mes, ordenarPor } = req.query || {};

        if (mes && !/^\d{4}-(0[1-9]|1[0-2])$/.test(mes)) {
            return res.status(400).json({ ok: false, msg: 'mes debe ser YYYY-MM' });
        }
        if (fechaCorte && !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(fechaCorte)) {
            return res.status(400).json({ ok: false, msg: 'fechaCorte debe ser YYYY-MM-DD' });
        }

        const campoOrden = CAMPOS.includes(ordenarPor) ? ordenarPor : 'carteraTotal';

        const hasta = fechaCorte || (mes ? finMes(`${mes}-01`) : hoyMexico());
        const desde = fechaCorte || mes ? inicioMes(hasta) : null;

        const [socios, cartera, captacion] = await Promise.all([
            obtenerPar(ReporteSocios, 'fechaReporte', String, desde, hasta),
            obtenerPar(ReporteCartera, 'fechaReporte', aDate, desde, hasta),
            obtenerPar(ReporteCaptacion, 'fechaReporte', aDate, desde, hasta),
        ]);

        const fuentes = {
            partes: socios,
            carteraTotal: cartera,
            carteraVencido: cartera,
            captacionTotal: captacion,
        };

        const fechaBase =
            [socios.fecha, cartera.fecha, captacion.fecha].filter(Boolean).sort().at(-1) ?? hasta;
        const anio = Number(fechaBase.slice(0, 4));

        const docsMetas = await Sucursal.find(
            { anio, activa: true },
            { _id: 0, sucursalId: 1, nombre: 1, grupo: 1, metas: 1 }
        ).lean();

        const mapa = new Map();

        const ensureSucursal = (codigoRaw) => {
            const codigo = normCodigo(codigoRaw);
            if (!Number.isFinite(codigo) || codigo <= 0) return null;

            if (!mapa.has(codigo)) {
                mapa.set(codigo, {
                    sucursal: codigo,
                    nombre: null,
                    grupo: null,
                    ...enCeros(CAMPOS),
                    anterior: enCeros(CAMPOS),
                    metas: enCeros(CAMPOS_META),
                });
            }
            return mapa.get(codigo);
        };

        const unir = (registros, asignar) => {
            for (const r of registros || []) {
                const row = ensureSucursal(r.codigo);
                if (row) asignar(row, r);
            }
        };

        // Mismo mapeo para el periodo actual y el anterior
        const cargar = (periodo, destino) => {
            unir(socios[periodo]?.registros, (row, r) => {
                destino(row).partes = toNum(r.partes);
            });
            unir(cartera[periodo]?.registros, (row, r) => {
                destino(row).carteraTotal = toNum(r.total);
                destino(row).carteraVencido = toNum(r.vencido);
            });
            unir(captacion[periodo]?.registros, (row, r) => {
                destino(row).captacionTotal = toNum(r.total);
            });
        };

        cargar('actual', (row) => row);
        cargar('anterior', (row) => row.anterior);

        for (const m of docsMetas) {
            const row = ensureSucursal(m.sucursalId);
            if (!row) continue;

            row.nombre = m.nombre;
            row.grupo = m.grupo;
            for (const c of CAMPOS_META) row.metas[c] = toNum(m.metas?.[c]);
        }

        const sucursales = Array.from(mapa.values());

        const resumen = {
            ...enCeros(CAMPOS),
            anterior: enCeros(CAMPOS),
            metas: enCeros(CAMPOS_META),
        };

        for (const s of sucursales) {
            for (const c of CAMPOS) {
                resumen[c] += s[c];
                resumen.anterior[c] += s.anterior[c];
            }
            for (const c of CAMPOS_META) resumen.metas[c] += s.metas[c];
        }

        for (const fila of [...sucursales, resumen]) {
            fila.metas90 = aplicarFactor(fila.metas);
            fila.incremento = {};
            fila.porcentaje = {};
            fila.promedioDiario = {};
            fila.porCumplir = {};

            for (const c of CAMPOS) {
                const { actual, anterior, dias } = fuentes[c];
                if (!anterior) fila.anterior[c] = null;

                const dif = actual && anterior ? fila[c] - fila.anterior[c] : null;

                fila.incremento[c] = dif !== null ? redondear(dif) : null;
                fila.porcentaje[c] =
                    dif !== null && fila.anterior[c] > 0
                        ? redondear((dif / fila.anterior[c]) * 100)
                        : null;
                fila.promedioDiario[c] = dif !== null ? redondear(dif / dias) : null;
            }

            for (const m of CAMPOS_META) {
                const inc = fila.incremento[META_A_CAMPO[m]];
                const meta = m === 'vencido' ? fila.metas[m] : fila.metas90[m];
                fila.porCumplir[m] =
                    inc === null || sinDatos(fila, m) ? null : redondear(inc - meta);
            }
        }

        const totales = Object.fromEntries(
            CAMPOS_META.map((m) => [m, {
                meta: resumen.metas[m],
                meta90: resumen.metas90[m],
                crecimiento: resumen.incremento[META_A_CAMPO[m]],
                porCumplir: resumen.porCumplir[m],
            }])
        );
        // Calcula esLider, totalPorcentaje, metasCumplidas y desglose por cada sucursal
        calcularBonosPorGrupo(sucursales);

        // Ordenar primero por grupo y luego por incremento (descendente)
        sucursales.sort((a, b) => {
            const grupoA = Number(a.grupo) || 999;
            const grupoB = Number(b.grupo) || 999;
            if (grupoA !== grupoB) return grupoA - grupoB;

            const incA = a.incremento[campoOrden] ?? -Infinity;
            const incB = b.incremento[campoOrden] ?? -Infinity;
            if (incA !== incB) return incB - incA;

            return a.sucursal - b.sucursal;
        });

        const porReporte = (llave) => ({
            socios: socios[llave],
            cartera: cartera[llave],
            captacion: captacion[llave],
        });

        return res.status(200).json({
            ok: true,
            anio,
            totales,
            fechas: {
                actual: porReporte('fecha'),
                anterior: porReporte('fechaAnterior'),
                base: porReporte('base'),
                dias: porReporte('dias'),
            },
            resumen,
            sucursales,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Hable con el administrador.' });
    }
};

module.exports = {
    getRecap,
};