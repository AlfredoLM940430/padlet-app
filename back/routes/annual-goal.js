const express = require('express');
const router  = express.Router();
const { CreateAnualGoal, GetAnualGoal } = require('../controllers/anualGoal');

router.post('/annual-goal', CreateAnualGoal)
router.get('/get-annual-goal', GetAnualGoal)

module.exports = router;