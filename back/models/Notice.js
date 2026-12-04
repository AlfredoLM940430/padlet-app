const { Schema, model, mongoose } = require('mongoose');

const NoticeSchema = Schema({
    dept: { //* RRHH
        type: String,
        required: true
    },
    urgency: { //* ALTA
        type: String,
        required: true
    },
    meta: { //* Circular RH-2026-12
        type: String,
        required: true
    },
    date: { //TODO
        type: Date,
        required: true
    },
    expires: { //*
        type: Date,
        required: true
    },
    title: { //*
        type: String,
        required: true
    },
    body: { //*
        type: String,
        required: false
    },
    author: { //TODO
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Colaborador',
        default: null
    },
    linkUrl: { //*
        type: String,
        required: false
    },
    pin: {
        type: Boolean,
        default: false
    },
    action: { //acuse
        requiresConfirmation: {
            type: Boolean,
            default: false
        },
        confirmedBy: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Colaborador'
        }],
        confirmedByName: [{
            type: String,
            required: false
        }],
        confirmationCount: {
            type: Number,
            default: 0
        }
    },
    archived: {
        type: Boolean,
        default: false
    },
});

module.exports = model('Notice', NoticeSchema);