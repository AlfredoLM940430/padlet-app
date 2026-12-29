const express = require('express');
const Sucursal  = require('../models/Sucursal');
const CAMPOS_META = ['credito', 'captacion', 'socios', 'vencido'];

const CreateAnualGoal = async (req, res = express.response) => {
    const { sucursales, anio = new Date().getFullYear() } = req.body ?? {};
    
    if (!Array.isArray(sucursales) || sucursales.length === 0) {
        return res.status(400).json({ ok: false, msg: 'Envía al menos una sucursal' });
    }

    const year = Number(anio);
    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
        return res.status(400).json({ ok: false, msg: 'El año no es válido' });
    }

    const errores = [];

    const operaciones = sucursales.map((sucursal, i) => {
        const { id, nombre, activa = true, grupo } = sucursal ?? {};

        if (typeof id !== 'string' || !id.trim()) {
            errores.push(`sucursales[${i}]: falta el id`);
        }
        if (typeof nombre !== 'string' || !nombre.trim()) {
            errores.push(`sucursales[${i}]: falta el nombre`);
        }
        if (typeof activa !== 'boolean') {
            errores.push(`sucursales[${i}]: activa debe ser true o false`);
        }
        if (typeof grupo !== 'string' || !grupo.trim()) {
            errores.push(`sucursales[${i}]: falta el grupo`);
        }

        const metas = {};
        for (const campo of CAMPOS_META) {
            const valor = sucursal?.[campo];
            const numero = Number(valor);
            const vacio = valor === undefined || valor === null || String(valor).trim() === '';

            // if (vacio || !Number.isFinite(numero) || numero < 0) {
            if (vacio || !Number.isFinite(numero)) {
                errores.push(`sucursales[${i}]: ${campo} debe ser un número mayor o igual a 0`);
            } else if (campo === 'socios' && !Number.isInteger(numero)) {
                errores.push(`sucursales[${i}]: socios debe ser un número entero`);
            }
            metas[campo] = numero;
        }

        return {
            updateOne: {
                filter: { sucursalId: id, anio: year },
                update: { $set: { nombre, activa, metas, grupo } },
                upsert: true, // si no existe la crea, si existe la actualiza
            },
        };
    });

    if (errores.length > 0) {
        return res.status(400).json({ ok: false, errores });
    }

    try {
        const resultado = await Sucursal.bulkWrite(operaciones);

        return res.status(200).json({
            ok: true,
            anio: year,
            creadas: resultado.upsertedCount,
            actualizadas: resultado.modifiedCount,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al guardar las metas' });
    }
};

const GetAnualGoal = async (req, res = express.response) => {
    const { anio = new Date().getFullYear(), sucursalId } = req.query;

    const year = Number(anio);
    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
        return res.status(400).json({ ok: false, msg: 'El año no es válido' });
    }

    const filtro = { anio: year };
    if (sucursalId !== undefined) {
        if (typeof sucursalId !== 'string') {
        return res.status(400).json({ ok: false, msg: 'sucursalId no es válido' });
        }
        filtro.sucursalId = sucursalId;
    }

    try {
        const registros = await Sucursal.find(filtro).sort({ nombre: 1 }).lean();

        const sucursales = registros.map(({ sucursalId: id, nombre, activa, metas, grupo }) => ({
        id,
        nombre,
        activa,
        ...metas,
        grupo
        }));

        return res.status(200).json({ ok: true, anio: year, sucursales });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ ok: false, msg: 'Error al obtener las metas' });
    }
};

module.exports = {
    CreateAnualGoal,
    GetAnualGoal,
};