const express = require('express');
const router  = express.Router();
const { check } = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const { newNotice, getNotices, editNotices, deleteNotice, confirmNotice } = require('../controllers/notices');

router.get('/get-notices', getNotices);

router.post(
    '/new-notice',
    [
        check('dept', 'El Area es obligatoria').trim().notEmpty(),
        check('urgency', 'El tono del aviso es obligatorio').trim().notEmpty(),
        check('meta', 'El numero de circular es obligatorio').trim().notEmpty(),
        check('expires', 'La fecha de vigencia es obligatorio').trim().notEmpty(),
        check('title', 'El titulo es obligatorio').trim().notEmpty(),
        check('body', 'El cuerpo del aviso es obligatorio').trim().notEmpty(),
        check('author', 'El nombre de usuario es obligatorio').trim().notEmpty(),
        validarCampos
    ],
    newNotice,
);

router.post(
    '/update-notice/:id',
    [
        check('dept', 'El Area es obligatoria').trim().notEmpty(),
        check('urgency', 'El tono del aviso es obligatorio').trim().notEmpty(),
        check('meta', 'El numero de circular es obligatorio').trim().notEmpty(),
        check('expires', 'La fecha de vigencia es obligatorio').trim().notEmpty(),
        check('title', 'El titulo es obligatorio').trim().notEmpty(),
        check('body', 'El cuerpo del aviso es obligatorio').trim().notEmpty(),
        check('author', 'El nombre de usuario es obligatorio').trim().notEmpty(),
        validarCampos
    ],
    editNotices,
);

router.post('/confirm-notice/:id', confirmNotice);
router.post('/delete-notice/:id', deleteNotice);


module.exports = router;