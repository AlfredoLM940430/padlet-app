const { Schema, model } = require('mongoose');

const meta = { type: Number, required: true, min: 0 };

const SucursalSchema = new Schema(
  {
    sucursalId: { type: String, required: true, trim: true },
    nombre: { type: String, required: true, trim: true },
    activa: { type: Boolean, default: true },
    anio: { type: Number, required: true },
    metas: {
      credito: meta,
      captacion: meta,
      socios: meta,
      vencido: meta,
    },
    grupo: { type: String, required: true, trim: true },
  },
  { timestamps: true, versionKey: false }
);

SucursalSchema.index({ sucursalId: 1, anio: 1 }, { unique: true });

module.exports = model('Sucursal', SucursalSchema);