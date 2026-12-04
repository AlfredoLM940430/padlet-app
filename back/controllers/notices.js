const express = require('express');
const Colaborador = require('../models/Colaborador');
const Notice = require('../models/Notice');
const router  = express.Router();

const newNotice = async(req, res = express.response) => {
    const {
        title,
        dept,
        urgency,
        meta,
        expires,
        body,
        acuse,
        pin,
        hasLink,
        linkUrl,
        author,
    } = req.body;
    
    try {
        const colaboradorID = await Colaborador.findById(author).select('_id');

        if (!colaboradorID) {
            return res.status(404).json({ mensaje: 'Colaborador no encontrado' });
        }

        const expiresFromatted = new Date(expires);
        const requiresConfirmation = Boolean(acuse);

        const newNotice = new Notice({
            title,
            dept,
            urgency,
            meta,
            expires: expiresFromatted,
            body,
            linkUrl,
            author: colaboradorID._id,
            pin,
            date: new Date(),
            action: {
                requiresConfirmation,
                confirmedBy: [],
                confirmationCount: 0
            }
        });
    
        const savedNotice = await newNotice.save();

        return res.status(201).json({
            ok: true,
            notice: savedNotice.toObject(),
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msj: 'Hable con el administrador'
        });
    }
}

const getNotices = async (req, res = express.response) => {
    try {
        const notices = await Notice.find()
            .sort({ createdAt: -1 })
            .populate('author', 'firstName lastName branch');

        return res.status(200).json({
            ok: true,
            notices,
        });
    } catch (error) {
        console.error('Error al obtener noticias:', error);
        return res.status(500).json({
            ok: false,
            msg: 'Error interno al obtener las noticias',
        });
    }
};

const editNotices = async (req, res = express.response) => {
    const { id } = req.params;
    const {
        title,
        dept,
        urgency,
        meta,
        expires,
        body,
        acuse,
        pin,
        hasLink,
        linkUrl,
        author,
    } = req.body;

    const expiresFromatted = new Date(expires);

    try {
        const updateData = {
            title,
            dept,
            urgency,
            meta,
            expires: expiresFromatted,
            body,
            acuse,
            pin,
            hasLink,
            linkUrl,
            author,
        };

        if (acuse !== undefined) {
            updateData['action.requiresConfirmation'] = Boolean(acuse);
        }

        const notice = await Notice.findByIdAndUpdate(
            id,
            { $set: updateData },
            {
                returnDocument: 'after',
                runValidators: true,
            }
        );

        if (!notice) {
            return res.status(404).json({
                ok: false,
                msg: 'No se encontró la noticia con ese ID',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Noticia actualizada correctamente',
            notice,
        });
    } catch (error) {
        console.error('Error en editNotices:', error);
        return res.status(500).json({
            ok: false,
            msg: 'Error interno al actualizar la noticia',
        });
    }
};

const confirmNotice = async (req, res = express.response) => {

    const {id} = req.params;
    const {userId} = req.body;

    try {
        const colaborador = await Colaborador.findById(userId).select('firstName lastName');
        if (!colaborador) {
            return res.status(404).json({ message: 'Colaborador no encontrado' });
        }

        const fullName = `${colaborador.firstName || ''} ${colaborador.lastName || ''}`.trim();

        const updated = await Notice.findOneAndUpdate(
            {
                _id: id,
                'action.requiresConfirmation': true,
                'action.confirmedBy': { $ne: userId },
            },
            {
                $addToSet: {
                    'action.confirmedBy': userId,
                    ...(fullName && { 'action.confirmedByName': fullName }),
                },
                $inc: { 'action.confirmationCount': 1 },
            },
            { returnDocument: 'after' }
        );

        if (!updated) {
            const existing = await Notice.findById(id).select('_id action.confirmedBy action.confirmedByName');
            if (!existing) {
                return res.status(404).json({ message: 'Aviso no encontrado' });
            }
            return res.status(200).json({ message: 'Ya confirmado', notice: existing });
        }

        return res.status(200).json({ message: 'Confirmación registrada', notice: updated });
    } catch (error) {
        console.error('Error en editNotices:', error);
        return res.status(500).json({
            ok: false,
            msg: 'Error interno al actualizar la noticia',
        });
    }
};

const deleteNotice = async (req, res = express.response) => {
    const { id } = req.params;

    try {
        const deletedNotice = await Notice.findByIdAndDelete(id);

        if (!deletedNotice) {
            return res.status(404).json({
                ok: false,
                msg: 'No se encontró la noticia con ese ID',
            });
        }

        return res.status(200).json({
            ok: true,
            msg: 'Noticia eliminada correctamente',
            notice: deletedNotice,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: 'Error al eliminar la noticia',
        });
    }
};

module.exports = {
    newNotice,
    getNotices,
    editNotices,
    confirmNotice,
    deleteNotice,
}