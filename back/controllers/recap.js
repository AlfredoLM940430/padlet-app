const express = require('express');
const { ReporteSocios } = require('../models/MetaSocios');
const { ReporteCartera } = require('../models/MetaCredito');
const { ReporteCaptacion } = require('../models/MetaCaptacion');

const toNum = (val) => {
  if (val === null || val === undefined) return 0;
  const raw = val?.$numberDecimal ?? val?.toString?.() ?? val;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
};

// Normaliza "01" -> 1, "18" -> 18, 1 -> 1
const normCodigo = (codigo) => Number(String(codigo ?? '').trim());

const getRecap = async (req, res = express.response) => {
  try {
    const { fechaCorte } = req.query || {};

    const filtroSocios = fechaCorte ? { fechaCorte: String(fechaCorte).trim() } : {};
    const filtroFecha = {}; // Si quieres filtrar cartera/captación por fecha, parsea aquí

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

    const mapa = new Map();

    const ensureSucursal = (codigoRaw) => {
      const codigo = normCodigo(codigoRaw);
      if (!Number.isFinite(codigo) || codigo <= 0) return null;
      if (!mapa.has(codigo)) {
        mapa.set(codigo, {
          sucursal: codigo,
          partes: 0,          // de reportes_socios -> registros.partes
          carteraTotal: 0,    // de reportes_cartera -> registros.total
          carteraVencido: 0,  // de reportes_cartera -> registros.vencido
          captacionTotal: 0,  // de reportes_captacion -> registros.total
        });
      }
      return mapa.get(codigo);
    };

    for (const r of docSocios?.registros || []) {
      const row = ensureSucursal(r.codigo);
      if (row) row.partes = toNum(r.partes);
    }

    for (const r of docCartera?.registros || []) {
      const row = ensureSucursal(r.codigo);
      if (row) {
        row.carteraTotal = toNum(r.total);
        row.carteraVencido = toNum(r.vencido);
      }
    }

    for (const r of docCaptacion?.registros || []) {
      const row = ensureSucursal(r.codigo);
      if (row) row.captacionTotal = toNum(r.total);
    }

    const sucursales = Array.from(mapa.values()).sort((a, b) => a.sucursal - b.sucursal);

    const resumen = sucursales.reduce(
      (acc, s) => {
        acc.partes += s.partes;
        acc.carteraTotal += s.carteraTotal;
        acc.carteraVencido += s.carteraVencido;
        acc.captacionTotal += s.captacionTotal;
        return acc;
      },
      { partes: 0, carteraTotal: 0, carteraVencido: 0, captacionTotal: 0 }
    );

    return res.status(200).json({
      ok: true,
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
    return res.status(500).json({
      ok: false,
      msg: 'Hable con el administrador.',
    });
  }
};

module.exports = {
  getRecap,
};