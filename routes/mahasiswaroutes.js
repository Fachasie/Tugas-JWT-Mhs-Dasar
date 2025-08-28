const express = require('express');
const router = express.Router();
const mahasiswaController = require('../controllers/mahasiswacontroller');
const auth = require('../middlewares/auth');


router.get('/', mahasiswaController.getAll);            // public
router.get('/:id', mahasiswaController.getById);        //
router.post('/', auth, mahasiswaController.create); // protected
router.put('/:id', auth, mahasiswaController.update); // protected
router.delete('/:id', auth, mahasiswaController.remove); // protected

module.exports = router;