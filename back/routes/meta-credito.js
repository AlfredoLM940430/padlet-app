const express = require('express');
const { check } = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const router  = express.Router();
const { newColaborator } = require('../controllers/colaborators');
const { CreateCredito, getCredito } = require('../controllers/metaCredito');
const { CreateCaptacion, getCaptacion } = require('../controllers/metaCaptacion');
const { CreateSocios, getSocios } = require('../controllers/metaSocios');
const { getRecap } = require('../controllers/recap');

router.post('/meta-credito', CreateCredito)
router.get('/get-credito', getCredito)

router.post('/meta-captacion', CreateCaptacion)
router.get('/get-captacion', getCaptacion)

router.post('/meta-socios', CreateSocios)
router.get('/get-socios', getSocios)

router.get('/get-recap', getRecap)

module.exports = router;