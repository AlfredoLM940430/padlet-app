const mongoose = require('mongoose');
const express = require('express');
const { ReporteCartera } = require('../models/MetaCredito');

const toDecimal = (value) => {
    if (value === null || value === undefined || value === '') {
        return mongoose.Types.Decimal128.fromString('0');
    }
    const str =
        typeof value === 'number'
        ? value.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 6 })
        : String(value).trim();

    return mongoose.Types.Decimal128.fromString(str);
};

const parseFechaDDMMYYYY = (fechaStr) => {
    if (typeof fechaStr !== 'string') return null;
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fechaStr.trim());
    if (!match) return null;

    const dia = Number(match[1]);
    const mes = Number(match[2]);
    const anio = Number(match[3]);
    const fecha = new Date(Date.UTC(anio, mes - 1, dia));

    if (
        fecha.getUTCFullYear() !== anio ||
        fecha.getUTCMonth() !== mes - 1 ||
        fecha.getUTCDate() !== dia
    ) {
        return null;
    }
        return fecha;
};

const toCentavos = (n) => BigInt(Math.round(Number(n) * 100));

const fromCentavosStr = (cents) => {
    const sign = cents < 0n ? '-' : '';
    const abs = cents < 0n ? -cents : cents;
    const entera = abs / 100n;
    const frac = (abs % 100n).toString().padStart(2, '0');
    return `${sign}${entera}.${frac}`;
};

const CreateCredito = async (req, res = express.response) => {

    try {
        const { fechaReporte, registros, origen } = req.body || {};
        console.log(fechaReporte);

        const fechaDate = parseFechaDDMMYYYY(fechaReporte);
        if (!fechaDate) {
            return res.status(400).json({
            ok: false,
            msg: 'fechaReporte inválida. Usa el formato DD/MM/YYYY.',
            });
        }

        if (!Array.isArray(registros) || registros.length === 0) {
            return res.status(400).json({
                ok: false,
                msg: 'registros debe ser un arreglo no vacío.',
            });
        }

        let sumaVigente = 0n;
        let sumaVencido = 0n;
        let sumaTotal = 0n;

        const registrosNormalizados = registros.map((item) => {
            const vigenteNum = Number(item.vigente ?? 0);
            const vencidoNum = Number(item.vencido ?? 0);
            const totalNum =
                item.total !== undefined && item.total !== null
                ? Number(item.total)
                : vigenteNum + vencidoNum;

            sumaVigente += toCentavos(vigenteNum);
            sumaVencido += toCentavos(vencidoNum);
            sumaTotal += toCentavos(totalNum);

            return {
                codigo: Number(item.codigo),
                vigente: toDecimal(item.vigente ?? 0),
                vencido: toDecimal(item.vencido ?? 0),
                total: toDecimal(totalNum),
            };
        });

        const totales = {
            vigente: mongoose.Types.Decimal128.fromString(fromCentavosStr(sumaVigente)),
            vencido: mongoose.Types.Decimal128.fromString(fromCentavosStr(sumaVencido)),
            total: mongoose.Types.Decimal128.fromString(fromCentavosStr(sumaTotal)),
        };

        const credito = await ReporteCartera.findOneAndUpdate(
            { fechaReporte: fechaDate },
            {
                $set: {
                fechaReporte: fechaDate,
                totales,
                registros: registrosNormalizados,
                ...(origen ? { origen: String(origen) } : {}),
                },
            },
            {
                upsert: true,
                new: true,
                runValidators: true,
                setDefaultsOnInsert: true,
            }
        );

        return res.status(201).json({
            ok: true,
            msg: 'Reporte de crédito guardado correctamente.',
            credito: {
                id: credito._id,
                fechaReporte,
                totalRegistros: credito.registros.length,
                totales: {
                    vigente: credito.totales.vigente.toString(),
                    vencido: credito.totales.vencido.toString(),
                    total: credito.totales.total.toString(),
                },
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador.',
        });
    }
};

const getCredito = async (req, res = express.response) => {
    try {
        const { fechaReporte } = req.query || {};
        let filtro = {};

        if (fechaReporte) {
            const fechaDate = parseFechaDDMMYYYY(fechaReporte);
            if (!fechaDate) {
                return res.status(400).json({
                ok: false,
                msg: 'fechaReporte inválida. Usa el formato DD/MM/YYYY.',
                });
            }
            filtro = { fechaReporte: fechaDate };
        }

        const doc = await ReporteCartera.findOne(filtro, {
            fechaReporte: 1,
            'totales.vencido': 1,
            'totales.total': 1,
            _id: 0,
        })
        .sort({ fechaReporte: -1 })
        .lean();

        if (!doc) {
            return res.status(404).json({
                ok: false,
                msg: 'No se encontró reporte de crédito.',
            });
        }

        const vencido = doc.totales?.vencido?.toString() ?? '0.00';
        const total = doc.totales?.total?.toString() ?? '0.00';

        console.log(vencido, total);
        
        return res.status(200).json({
            ok: true,
            fechaReporte: doc.fechaReporte,
            vencido,
            total,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador.',
        });
    }
};

module.exports = {
    CreateCredito,
    getCredito,
};