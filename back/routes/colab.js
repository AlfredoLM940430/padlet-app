const express = require('express');
const { check } = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const router  = express.Router();
const { newColaborator, getUser, updateUser, changePassword } = require('../controllers/colaborators');
const { validarJWT } = require('../middlewares/validar-jwt');

router.use(validarJWT);

router.post(
    '/new-colab',
    [
        check('firstName', 'El Nombre es Obligatorio').trim().notEmpty(),
        check('lastName', 'El Apellido es Obligatorio').trim().notEmpty(),
        check('branch', 'La sucursal es Obligatoria').trim().notEmpty(),
        check('area', 'El area es Obligatoria').trim().notEmpty(),
        check('email', 'El Email es Obligatorio').trim().isEmail().normalizeEmail(),
        check('userLevel', 'El tipo de usuario es obligatorio').trim().notEmpty(),
        check('registerBy', 'Usuario "BY" es obligatorio').trim().notEmpty(),
        validarCampos,
    ],
    newColaborator
)

router.get('/users/:user', getUser)

//router.post('/update/:id', [validarJWT, esAdmin], updateUser);
router.post('/update/:id', updateUser)

router.post('/update-profile', changePassword)

module.exports = router;