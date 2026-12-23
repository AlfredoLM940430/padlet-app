const mongoose = require('mongoose');
const express = require('express');
const { ReporteSocios } = require('../models/MetaSocios');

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

const getFechaCorteDefault = () => new Date().toISOString().slice(0, 10);

const CreateSocios = async (req, res = express.response) => {
  console.log(req.body);

  try {
    const { registros, fechaCorte, origen } = req.body || {};

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: 'registros debe ser un arreglo no vacío.',
      });
    }

    const corte = fechaCorte ? String(fechaCorte).trim() : getFechaCorteDefault();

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
      { fechaCorte: corte },
      {
        $set: {
          fechaCorte: corte,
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
        fechaCorte: socios.fechaCorte,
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
    const { fechaCorte } = req.query || {};
    const filtro = fechaCorte ? { fechaCorte: String(fechaCorte).trim() } : {};

    const doc = await ReporteSocios.findOne(filtro, {
      fechaCorte: 1,
      'totales.saldo': 1,
      'totales.partes': 1,
      _id: 0,
    })
      .sort({ fechaCorte: -1 })
      .lean();

    if (!doc) {
      return res.status(404).json({
        ok: false,
        msg: 'No se encontró reporte de socios.',
      });
    }

    const saldo = toDecimalStr(doc.totales?.saldo);
    const partes = doc.totales?.partes ?? 0;

    return res.status(200).json({
      ok: true,
      fechaCorte: doc.fechaCorte,
      saldo,
      partes,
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