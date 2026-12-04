const express = require('express');
const router = express.Router();
const  EstudantesController = require('../controllers/EstudanteController');

router.get('/', EstudantesController.listarTodos);
router.get('/:id', EstudantesController.listarPorId);
router.post('/', EstudantesController.salvar);
router.put('/:id', EstudantesController.editar);
router.delete('/:id', EstudantesController.deletar);

module.exports = router;