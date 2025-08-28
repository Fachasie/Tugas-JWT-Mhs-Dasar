const express = require('express');
const router = express.Router();
const nilaiController = require('../controllers/nilaicontroller');
const auth = require('../middlewares/auth');

router.get('/', nilaiController.getAll);            // public
router.get('/:id', nilaiController.getById);        //
router.post('/', auth, nilaiController.create); // protected
router.put('/:id', auth, nilaiController.update); // protected
router.delete('/:id', auth, nilaiController.remove); // protected

module.exports = router;