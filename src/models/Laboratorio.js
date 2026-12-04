const express = require('express');
const router = express.Router();
const LaboratorioController = require('../controllers/LaboratorioController');

router.get('/', LaboratorioController.listarTodos);
router.get('/:id', LaboratorioController.listarPorId);
router.post('/', LaboratorioController.salvar);
router.put('/:id', LaboratorioController.editar);
router.delete('/:id', LaboratorioController.deletar);

module.exports = router;