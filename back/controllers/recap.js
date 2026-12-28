const express = require('express');
const { ReporteSocios } = require('../models/MetaSocios');
const { ReporteCartera } = require('../models/MetaCredito');
const { ReporteCaptacion } = require('../models/MetaCaptacion');
const Sucursal  = require('../models/Sucursal');
const BASES = {
    2026: require('../json/metas-31-01-26'),
};

const toNum = (val) => {
    if (val === null || val === undefined) return 0;
    const raw = val?.$numberDecimal ?? val?.toString?.() ?? val;
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
};

// Normaliza "01" -> 1, "18" -> 18, 1 -> 1
const normCodigo = (codigo) => Number(String(codigo ?? '').trim());

const FACTOR_META = 0.9;
const CAMPOS = ['partes', 'carteraTotal', 'carteraVencido', 'captacionTotal'];
const CAMPOS_META = ['credito', 'captacion', 'socios', 'vencido'];

const enCeros = (campos) => Object.fromEntries(campos.map((c) => [c, 0]));
const aplicarFactor = (metas) =>
    Object.fromEntries(CAMPOS_META.map((c) => [c, metas[c] * FACTOR_META]));
const restar = (actual, anterior) =>
    Object.fromEntries(CAMPOS.map((c) => [c, actual[c] - anterior[c]]));

const getRecap = async (req, res = express.response) => {
    try {
        const { fechaCorte, anio: anioQuery } = req.query || {};

        const filtroSocios = fechaCorte ? { fechaCorte: String(fechaCorte).trim() } : {};
        const filtroFecha = {};

        const [docSocios, docCartera, docCaptacion] = await Promise.all([
            ReporteSocios.findOne(filtroSocios, { fechaCorte: 1, registros: 1, _id: 0 })
                .sort({ fechaCorte: -1 })
                .lean(),
            ReporteCartera.findOne(filtroFecha, { fechaReporte: 1, registros: 1, _id: 0 })
                .sort({ fechaReporte: -1 })
                .lean(),
            ReporteCaptacion.findOne(filtroFecha, { fechaReporte: 1, registros: 1, _id: 0 })
                .sort({ fechaReporte: -1 })
                .lean(),
        ]);

        const anio =
            Number(anioQuery) ||
            Number(String(docSocios?.fechaCorte ?? '').match(/20\d{2}/)?.[0]) ||
            new Date().getFullYear();

        const base = BASES[anio];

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

        // Recorre registros y ejecuta la asignación en su sucursal
        const unir = (registros, asignar) => {
            for (const r of registros || []) {
                const row = ensureSucursal(r.codigo);
                if (row) asignar(row, r);
            }
        };

        // Actual
        unir(docSocios?.registros, (row, r) => { row.partes = toNum(r.partes); });
        unir(docCartera?.registros, (row, r) => {
            row.carteraTotal = toNum(r.total);
            row.carteraVencido = toNum(r.vencido);
        });
        unir(docCaptacion?.registros, (row, r) => { row.captacionTotal = toNum(r.total); });

        // Año anterior
        unir(base?.registroSocio, (row, r) => { row.anterior.partes = toNum(r.partes); });
        unir(base?.registrosCredito, (row, r) => { row.anterior.carteraTotal = toNum(r.total); });
        unir(base?.registrosVencidos, (row, r) => { row.anterior.carteraVencido = toNum(r.total); });
        unir(base?.registroCaptacion, (row, r) => { row.anterior.captacionTotal = toNum(r.total); });

        // Metas
        for (const m of docsMetas) {
            const row = ensureSucursal(m.sucursalId);
            if (!row) continue;

            row.nombre = m.nombre;
            row.grupo = m.grupo;
            for (const c of CAMPOS_META) row.metas[c] = toNum(m.metas?.[c]);
        }

        const sucursales = Array.from(mapa.values()).sort((a, b) => a.sucursal - b.sucursal);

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
            fila.incremento = base ? restar(fila, fila.anterior) : null;
        }

        return res.status(200).json({
            ok: true,
            anio,
            fechas: {
                socios: docSocios?.fechaCorte ?? null,
                cartera: docCartera?.fechaReporte ?? null,
                captacion: docCaptacion?.fechaReporte ?? null,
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