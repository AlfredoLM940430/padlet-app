const express = require('express');
const router  = express.Router();
const { validarJWT } = require('../middlewares/validar-jwt');
const { revalidarToken } = require('../controllers/colaborators');

router.use(validarJWT);

router.get('/auth/me', revalidarToken);

module.exports = router;