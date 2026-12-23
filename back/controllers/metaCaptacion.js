const mongoose = require('mongoose');
const express = require('express');
const { ReporteCaptacion } = require('../models/MetaCaptacion');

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

const parseFechaCaptacion = (fechaStr) => {
  if (typeof fechaStr !== 'string') return null;
  const match = /^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/.exec(fechaStr.trim());
  if (!match) return null;

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const anioRaw = Number(match[3]);
  const anio = match[3].length === 2 ? 2000 + anioRaw : anioRaw;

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

const toDecimalStr = (val) => val?.$numberDecimal ?? val?.toString() ?? '0.00';

const CreateCaptacion = async (req, res = express.response) => {
  console.log(req.body);

  try {
    const { fechaReporte, registros, origen } = req.body || {};

    const fechaDate = parseFechaCaptacion(fechaReporte);
    if (!fechaDate) {
      return res.status(400).json({
        ok: false,
        msg: 'fechaReporte inválida. Usa el formato DD/MM/YY o DD/MM/YYYY.',
      });
    }

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: 'registros debe ser un arreglo no vacío.',
      });
    }

    let sumaGeneral = 0n;

    const registrosNormalizados = registros.map((item) => {
      const totalNum = Number(item.total ?? 0);
      sumaGeneral += toCentavos(totalNum);

      return {
        codigo: String(item.codigo ?? '').trim(),
        total: toDecimal(item.total ?? 0),
      };
    });

    const totalGeneral = mongoose.Types.Decimal128.fromString(
      fromCentavosStr(sumaGeneral)
    );

    const captacion = await ReporteCaptacion.findOneAndUpdate(
      { fechaReporte: fechaDate },
      {
        $set: {
          fechaReporte: fechaDate,
          totalGeneral,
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
      msg: 'Reporte de captación guardado correctamente.',
      captacion: {
        id: captacion._id,
        fechaReporte,
        totalRegistros: captacion.registros.length,
        totalGeneral: toDecimalStr(captacion.totalGeneral),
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

const getCaptacion = async (req, res = express.response) => {
  try {
    const { fechaReporte } = req.query || {};
    let filtro = {};

    if (fechaReporte) {
      const fechaDate = parseFechaCaptacion(fechaReporte);
      if (!fechaDate) {
        return res.status(400).json({
          ok: false,
          msg: 'fechaReporte inválida. Usa el formato DD/MM/YY o DD/MM/YYYY.',
        });
      }
      filtro = { fechaReporte: fechaDate };
    }

    const doc = await ReporteCaptacion.findOne(filtro, {
      fechaReporte: 1,
      totalGeneral: 1,
      _id: 0,
    })
      .sort({ fechaReporte: -1 })
      .lean();

    if (!doc) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró reporte de captación.',
      });
    }

    const totalGeneral = toDecimalStr(doc.totalGeneral);

    return res.status(200).json({
      ok: true,
      fechaReporte: doc.fechaReporte,
      totalGeneral,
      // Si en el frontend prefieres número:
      // totalGeneralNum: Number(totalGeneral),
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
  CreateCaptacion,
  getCaptacion,
};