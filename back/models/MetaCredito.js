const mongoose = require('mongoose');

const { Schema } = mongoose;

const RegistroCarteraSchema = new Schema(
  {
    codigo: {
      type: Number,
      required: true,
      min: 1,
      max: 19,
    },
    vigente: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
    vencido: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
    total: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const ReporteCarteraSchema = new Schema(
  {
    fechaReporte: {
      type: Date,
      required: true,
      unique: true,
      index: true,
    },
    totales: {
      vigente: { type: Schema.Types.Decimal128, required: true, default: 0 },
      vencido: { type: Schema.Types.Decimal128, required: true, default: 0 },
      total: { type: Schema.Types.Decimal128, required: true, default: 0 },
    },
    registros: {
      type: [RegistroCarteraSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'El reporte debe incluir al menos un registro.',
      },
    },
    origen: {
      type: String,
      trim: true,
      default: 'cierre_diario',
    },
  },
  {
    collection: 'reportes_cartera',
    timestamps: true,
  }
);

ReporteCarteraSchema.statics.parseFechaReporte = function (fechaStr) {
  const [dia, mes, anio] = fechaStr.split('/').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia));
};

const ReporteCartera =
  mongoose.models.ReporteCartera ||
  mongoose.model('ReporteCartera', ReporteCarteraSchema);

module.exports = {
  ReporteCartera,
};