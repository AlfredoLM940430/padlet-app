const mongoose = require('mongoose');

const { Schema } = mongoose;

const RegistroCaptacionSchema = new Schema(
  {
    codigo: {
      type: String,
      required: true,
      trim: true,
    },
    total: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const ReporteCaptacionSchema = new Schema(
  {
    fechaReporte: {
      type: Date,
      required: true,
      unique: true,
      index: true,
    },
    totalGeneral: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
    registros: {
      type: [RegistroCaptacionSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'El reporte de captación debe incluir al menos un registro.',
      },
    },
    origen: {
      type: String,
      trim: true,
      default: 'cierre_diario',
    },
  },
  {
    collection: 'reportes_captacion',
    timestamps: true,
  }
);

// Soporta "14/12/26" y "14/12/2026"
ReporteCaptacionSchema.statics.parseFechaReporte = function (fechaStr) {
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

const ReporteCaptacion =
  mongoose.models.ReporteCaptacion ||
  mongoose.model('ReporteCaptacion', ReporteCaptacionSchema);

module.exports = {
  ReporteCaptacion,
};