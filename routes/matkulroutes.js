const express = require('express');
const router = express.Router();
const matkulController = require('../controllers/matkulcontroller');
const auth = require('../middlewares/auth');

router.get('/', matkulController.getAll);            // public
router.get('/:id', matkulController.getById);        //
router.post('/', auth, matkulController.create); // protected
router.put('/:id', auth, matkulController.update); // protected
router.delete('/:id', auth, matkulController.remove); // protected

module.exports = router;