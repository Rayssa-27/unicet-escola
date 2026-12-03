
const express = require('express');
const router = express.Router();

const TurmaController = require('../controllers/TurmaController');

router.get('/', TurmaController.listarTodos);
router.get('/:id', TurmaController.listarPorId);
router.post('/', TurmaController.salvar);
router.put('/:id', TurmaController.editar);
router.delete('/:id', TurmaController.deletar);

module.exports = router;
