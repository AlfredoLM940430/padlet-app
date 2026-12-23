const mongoose = require('mongoose');

const { Schema } = mongoose;

const RegistroSocioSchema = new Schema(
  {
    codigo: {
      type: Number,
      required: true,
    },
    saldo: {
      type: Schema.Types.Decimal128,
      required: true,
      default: 0,
    },
    partes: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  { _id: false }
);

const ReporteSociosSchema = new Schema(
  {
    // Si no llega fecha en el body, se toma el día UTC del corte (ej. "2026-12-22")
    fechaCorte: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    totales: {
      saldo: {
        type: Schema.Types.Decimal128,
        required: true,
        default: 0,
      },
      partes: {
        type: Number,
        required: true,
        default: 0,
      },
    },
    registros: {
      type: [RegistroSocioSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'El reporte de socios debe incluir al menos un registro.',
      },
    },
    origen: {
      type: String,
      trim: true,
      default: 'cierre_diario',
    },
  },
  {
    collection: 'reportes_socios',
    timestamps: true,
  }
);

const ReporteSocios =
  mongoose.models.ReporteSocios ||
  mongoose.model('ReporteSocios', ReporteSociosSchema);

module.exports = {
  ReporteSocios,
};