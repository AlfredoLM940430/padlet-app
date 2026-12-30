const express = require('express');
// const router  = express.Router();
// const { default: axios } = require('axios');
const bcrypt = require('bcryptjs');
const Colaborador = require('../models/Colaborador');
const { generarToken } = require('../helpers/jwt');
const { isValidObjectId } = require('mongoose');

const Login = async(req, res = express.response) => {
    
    const {email, password} = req.body;

    try {
        const colaborador = await Colaborador.findOne({email})
        if(!colaborador) {
            return res.status(400).json({
                ok: false,
                msj: 'El colaborador no existe',   
            });
        } 

        const validPassword = bcrypt.compareSync(password, colaborador.password);
        if(!validPassword) {
            return res.status(400).json({
                ok: false,
                msj: 'Password incorrecta',
            })
        }

        const token = await generarToken(colaborador._id, colaborador.firstName);

        res.json({
            ok: true,
            token,
            userData: {
                id: colaborador._id,
                firstName: colaborador.firstName,
                lastName: colaborador.lastName,
                branch: colaborador.branch,
                area: colaborador.area,
                userLevel: colaborador.userLevel,
                email: colaborador.email,
            }
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            msj: `Hable con el administrador, ${error}`,
        });
    }
}

const newColaborator = async(req, res = express.response) => {
    const {
        firstName,
        lastName,
        branch,
        area,
        email,
        phone,
        userLevel,
        registerBy,
        password
    } = req.body;

    try {
        if (!password || typeof password !== 'string') {
            return res.status(400).json({
                ok: false,
                msg: 'La contraseña es obligatoria y debe ser un texto válido'
            });
        }

        const existeEmail = await Colaborador.findOne({ email });
        if (existeEmail) {
            return res.status(400).json({
                ok: false,
                msg: 'Ya existe un colaborador registrado con ese correo'
            });
        }

        const colaborador = new Colaborador({
            firstName,
            lastName,
            branch,
            area,
            email,
            phone,
            userLevel,
            registerBy: registerBy,
            mustChangePassword: true
        });

        const salt = await bcrypt.genSalt(10);
        colaborador.password = await bcrypt.hash(password, salt);

        const colaboradorGuardado = await colaborador.save();

        const colaboradorResponse = colaboradorGuardado.toObject();
        delete colaboradorResponse.password;

        return res.status(201).json({
            ok: true,
            colaborador: colaboradorResponse
        });

    } catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(400).json({
                ok: false,
                msg: 'Ya existe un colaborador registrado con esos datos'
            });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                ok: false,
                msg: 'Error de validación en los datos del colaborador',
                errors: error.errors
            });
        }

        return res.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        });
    }
}

const revalidarToken = async (req, res = express.response) => {
    const { uid } = req;

    try {
        const colaborador = await Colaborador.findById(uid);

        if (!colaborador) {
            return res.status(404).json({
                ok: false,
                msj: 'El colaborador ya no existe en la base de datos'
            });
        }

        const token = await generarToken(colaborador._id, colaborador.firstName);

        res.json({
            ok: true,
            token,
            data: {
                id: colaborador._id,
                firstName: colaborador.firstName,
                lastName: colaborador.lastName,
                branch: colaborador.branch,
                area: colaborador.area,
                userLevel: colaborador.userLevel,
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msj: 'Hable con el administrador'
        });
    }
};

const getUser = async (req, res = express.response) => {
    try {
        // evita que caracteres como . * ( se interpreten como regex
        const texto = req.params.user.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(texto, 'i');

        const users = await Colaborador.find({
            $or: [{ firstName: regex }, { email: regex }],
        })
            .select('firstName lastName branch email userLevel area') // nunca devuelvas la contraseña
            .limit(20);
            
        res.json(
            users.map((u) => ({
                id: u._id,
                nombre: `${u.firstName} ${u.lastName}`,
                correo: u.email,
                sucursal: u.branch,
            }))
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al buscar usuarios' });
    }
};

const updateUser = async (req, res = express.response) => {

    const { id } = req.params;
    const { userLevel, email, branch, area, password } = req.body;

    if (!isValidObjectId(id)) {
        return res.status(400).json({ ok: false, message: 'ID de usuario no válido' });
    }

    try {
        // Solo se actualizan los campos permitidos que sí llegaron
        const cambios = {};
        for (const [campo, valor] of Object.entries({ userLevel, email, branch, area })) {
            if (valor === undefined) continue;
            if (typeof valor !== 'string' || !valor.trim()) {
                return res.status(400).json({ ok: false, message: `El campo ${campo} no es válido` });
            }
            cambios[campo] = valor.trim();
        }

        if (cambios.email) cambios.email = cambios.email.toLowerCase();

        if (password !== undefined) {
            if (typeof password !== 'string' || password.length < 8) {
                return res.status(400).json({ ok: false, message: 'La contraseña debe tener al menos 8 caracteres' });
            }
            cambios.password = await bcrypt.hash(password, 10);
        }

        if (Object.keys(cambios).length === 0) {
            return res.status(400).json({ ok: false, message: 'No hay cambios para guardar' });
        }

        const usuario = await Colaborador.findByIdAndUpdate(
            id,
            { $set: cambios },
            { new: true, runValidators: true }
        ).select('-password');

        if (!usuario) {
            return res.status(404).json({ ok: false, message: 'Usuario no encontrado' });
        }

        return res.json({ ok: true, usuario });

    } catch (error) {
        // Índice único duplicado, por ejemplo el correo
        if (error.code === 11000) {
            return res.status(409).json({ ok: false, message: 'Ese correo ya está registrado' });
        }
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({ ok: false, message: 'Hay datos no válidos' });
        }
        console.error(error);
        return res.status(500).json({ ok: false, message: 'Error al actualizar el usuario' });
    }
};

const changePassword = async (req, res = express.response) => {
    const { uid } = req; // lo pone tu middleware de JWT, nunca el body
    //console.log(req);
    
    const { currentPassword, newPassword } = req.body;

    if (typeof currentPassword !== 'string' || !currentPassword ||
        typeof newPassword !== 'string' || newPassword.length < 8) {
        return res.status(400).json({
            ok: false,
            msj: 'Envía tu contraseña actual y una nueva de al menos 8 caracteres'
        });
    }

    try {
        // +password por si en el schema tiene select: false
        const colaborador = await Colaborador.findById(uid).select('+password');

        if (!colaborador) {
            return res.status(404).json({
                ok: false,
                msj: 'El colaborador ya no existe en la base de datos'
            });
        }

        const coincide = await bcrypt.compare(currentPassword, colaborador.password);

        if (!coincide) {
            // 400 y no 401, para que el front no lo tome como sesión vencida
            return res.status(400).json({
                ok: false,
                msj: 'La contraseña actual es incorrecta'
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                ok: false,
                msj: 'La nueva contraseña debe ser diferente a la actual'
            });
        }

        const hash = await bcrypt.hash(newPassword, 10);
        await Colaborador.updateOne({ _id: uid }, { $set: { password: hash } });

        res.json({
            ok: true,
            msj: 'Contraseña actualizada'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msj: 'Hable con el administrador'
        });
    }
};

module.exports = {
    Login,
    newColaborator,
    revalidarToken,
    getUser,
    updateUser,
    changePassword,
}