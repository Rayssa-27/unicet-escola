const express = require('express');
const router = express.Router();
const controller = require('../controllers/FrequenciaController');

router.get('/', (req, res) => controller.listarTodos(req, res));
router.get('/matricula/:matricula_id',
 (req, res) => controller.listarPorMatricula(req, res));
router.post('/', (req, res) => controller.salvar(req, res));
router.put('/:id', (req, res) => controller.editar(req, res));
router.delete('/:id', (req, res) => controller.deletar(req, res));
module.exports = router;