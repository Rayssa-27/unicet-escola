const Frequencia = require('../models/Frequencia');

exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Frequência']
    // #swagger.summary = 'Lista todas as frequências cadastradas'
    Frequencia.listarTodos((err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
};

exports.listarPorMatricula = (req, res) => {
    // #swagger.tags = ['Frequência']
    // #swagger.summary = 'Lista frequências por ID da matrícula'
    Frequencia.listarPorMatricula(req.params.matricula_id, (err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
};

exports.salvar = (req, res) => {
    // #swagger.tags = ['Frequência']
    // #swagger.summary = 'Registra uma nova frequência'
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (presente !== 0 && presente !== 1) {
        return res.status(400).json({
            mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
        });
    }

    Frequencia.salvar({ matricula_id, turma_id, dataAula, presente }, function (err) {
        if (err) return res.status(400).json({ erro: err.message });
        res.status(201).json({ id: this.lastID, ...req.body });
    });
};

exports.editar = (req, res) => {
    // #swagger.tags = ['Frequência']
    // #swagger.summary = 'Atualiza uma frequência existente'
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (presente !== 0 && presente !== 1) {
        return res.status(400).json({
            mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
        });
    }

    Frequencia.editar(
        req.params.id,
        { matricula_id, turma_id, dataAula, presente },
        function (err) {
            if (err) return res.status(400).json({ erro: err.message });
            if (!this.changes) {
                return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
            }
            res.json({ mensagem: 'Frequência atualizada.' });
        }
    );
};

exports.deletar = (req, res) => {
    // #swagger.tags = ['Frequência']
    // #swagger.summary = 'Exclui uma frequência existente'
    Frequencia.deletar(req.params.id, function (err) {
        if (err) return res.status(400).json({ erro: err.message });
        if (!this.changes) {
            return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
        }
        res.json({ mensagem: 'Frequência excluída.' });
    });
};