const { Schema, model, mongoose } = require('mongoose');

const SucursalDetalleSchema = Schema({
sucursalId: { type: Number, required: true },
  nombre: { type: String, required: true, trim: true },
  total: { type: Number, required: true, min: 0 },
  vigente: { type: Number, required: true, min: 0 },
  vencido: { type: Number, required: true, min: 0 }
}, { _id: false });

const CorteCarteraSchema = Schema({
tipoReporte: { 
    type: String, 
    enum: ['CREDITOS', 'CAPTACION', 'AHORRO'], 
    default: 'CREDITOS',
    required: true 
  },
  fechaCorte: { 
    type: Date, 
    required: true 
  },
  resumenGlobal: {
    totalConsolidado: { type: Number, required: true },
    totalVigente: { type: Number, required: true },
    totalVencido: { type: Number, required: true }
  },
  sucursales: {
    type: [SucursalDetalleSchema],
    validate: [arr => arr.length > 0, 'Debe incluir al menos una sucursal']
  },
//   auditoria: {
//     usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
//     fechaConfirmacion: { type: Date, default: Date.now }
//   }
}, { 
  timestamps: true,
  collection: 'cortes_cartera'
});

CorteCarteraSchema.index({ tipoReporte: 1, fechaCorte: 1 }, { unique: true });

module.exports = model('CorteCartera', CorteCarteraSchema);