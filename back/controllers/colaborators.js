const express = require('express');
// const router  = express.Router();
// const { default: axios } = require('axios');
const bcrypt = require('bcryptjs');
const Colaborador = require('../models/Colaborador');
const { generarToken } = require('../helpers/jwt');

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

            console.log(users);
            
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

module.exports = {
    Login,
    newColaborator,
    revalidarToken,
    getUser
}