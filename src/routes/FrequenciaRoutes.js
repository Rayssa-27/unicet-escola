const express = require('express');
const router = express.Router();

const FrequenciaController = require('../controllers/FrequenciaController');

router.get('/', FrequenciaController.listarTodos);
router.get('/matricula/:matricula_id', FrequenciaController.listarPorMatricula);
router.post('/', FrequenciaController.salvar);
router.put('/:id', FrequenciaController.editar);
router.delete('/:id', FrequenciaController.deletar);

module.exports = router;
