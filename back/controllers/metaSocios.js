const mongoose = require('mongoose');
const express = require('express');
const { ReporteSocios } = require('../models/MetaSocios');

const parseFechaDDMMYYYY = (valor) => {
  if (typeof valor !== 'string') return null;
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor.trim());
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

const formatFechaDDMMYYYY = (date) => {
  const d = new Date(date);
  const dia = String(d.getUTCDate()).padStart(2, '0');
  const mes = String(d.getUTCMonth() + 1).padStart(2, '0');
  const anio = d.getUTCFullYear();
  return `${dia}/${mes}/${anio}`;
};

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

const toCentavos = (n) => BigInt(Math.round(Number(n) * 100));

const fromCentavosStr = (cents) => {
  const sign = cents < 0n ? '-' : '';
  const abs = cents < 0n ? -cents : cents;
  const entera = abs / 100n;
  const frac = (abs % 100n).toString().padStart(2, '0');
  return `${sign}${entera}.${frac}`;
};

const toDecimalStr = (val) => val?.$numberDecimal ?? val?.toString() ?? '0.00';

const CreateSocios = async (req, res = express.response) => {
  console.log(req.body);

  try {
    const { registros, fechaReporte, origen } = req.body || {};

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: 'registros debe ser un arreglo no vacío.',
      });
    }

    let fechaDate;

    if (fechaReporte !== undefined && fechaReporte !== null && String(fechaReporte).trim() !== '') {
      fechaDate = parseFechaDDMMYYYY(String(fechaReporte).trim());
      if (!fechaDate) {
        return res.status(400).json({
          ok: false,
          msg: 'fechaReporte inválida. Usa el formato DD/MM/YYYY.',
        });
      }
    } else {
      const ahora = new Date();
      fechaDate = new Date(Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), ahora.getUTCDate()));
    }

    let sumaSaldoCentavos = 0n;
    let sumaPartes = 0;

    const registrosNormalizados = registros.map((item) => {
      const saldoNum = Number(item.saldo ?? 0);
      const partesNum = Number(item.partes ?? 0);

      sumaSaldoCentavos += toCentavos(saldoNum);
      sumaPartes += partesNum;

      return {
        codigo: Number(item.codigo),
        saldo: toDecimal(item.saldo ?? 0),
        partes: partesNum,
      };
    });

    const totales = {
      saldo: mongoose.Types.Decimal128.fromString(
        fromCentavosStr(sumaSaldoCentavos)
      ),
      partes: sumaPartes,
    };

    const socios = await ReporteSocios.findOneAndUpdate(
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
      msg: 'Reporte de socios guardado correctamente.',
      socios: {
        id: socios._id,
        fechaReporte: formatFechaDDMMYYYY(socios.fechaReporte),
        fechaReporteISO: socios.fechaReporte,
        totalRegistros: socios.registros.length,
        totales: {
          saldo: toDecimalStr(socios.totales.saldo),
          partes: socios.totales.partes,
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

const getSocios = async (req, res = express.response) => {
  try {
    const { fechaReporte } = req.query || {};
    let filtro = {};

    if (fechaReporte) {
      const fechaDate = parseFechaDDMMYYYY(String(fechaReporte).trim());
      if (!fechaDate) {
        return res.status(400).json({
          ok: false,
          msg: 'fechaReporte inválida. Usa el formato DD/MM/YYYY.',
        });
      }
      filtro = { fechaReporte: fechaDate };
    }

    const doc = await ReporteSocios.findOne(filtro, {
      fechaReporte: 1,
      'totales.saldo': 1,
      'totales.partes': 1,
      _id: 0,
    })
      .sort({ fechaReporte: -1, _id: -1 })
      .lean();

    if (!doc) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró reporte de socios.',
      });
    }

    return res.status(200).json({
      ok: true,
      fechaReporte: formatFechaDDMMYYYY(doc.fechaReporte),
      fechaReporteISO: doc.fechaReporte,
      saldo: toDecimalStr(doc.totales?.saldo),
      partes: doc.totales?.partes ?? 0,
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
  CreateSocios,
  getSocios,
};