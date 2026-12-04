const Disciplina = require('../models/Disciplina');

exports.listar = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Lista todas as disciplinas cadastradas'
    Disciplina.listarTodos((err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
};

exports.buscarPorId = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Busca uma disciplina por ID'
    Disciplina.buscarPorId(req.params.id, (err, row) => {
        if (err) return res.status(500).json(err);
        if (!row) return res.status(404).json({ mensagem: 'Disciplina não encontrada' });
        res.json(row);
    });
};

exports.buscarPorCurso = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Lista disciplinas por ID do curso'
    Disciplina.buscarPorCurso(req.params.curso_id, (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
};

exports.criar = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Cria uma nova disciplina'
    const { nome, codigo, cargaHoraria, curso_id } = req.body;

    Disciplina.criar({ nome, codigo, cargaHoraria, curso_id }, function (err) {
        if (err) return res.status(400).json(err);
        res.status(201).json({
            id: this.lastID,
            nome,
            codigo,
            cargaHoraria,
            curso_id
        });
    });
};

exports.atualizar = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Atualiza uma disciplina existente'
    const { nome, codigo, cargaHoraria } = req.body;

    Disciplina.atualizar(req.params.id, { nome, codigo, cargaHoraria }, function (err) {
        if (err) return res.status(400).json(err);
        if (this.changes === 0) return res.status(404).json({ mensagem: 'Disciplina não encontrada' });
        res.json({ mensagem: 'Disciplina atualizada com sucesso' });
    });
};

exports.excluir = (req, res) => {
    // #swagger.tags = ['Disciplinas']
    // #swagger.summary = 'Exclui uma disciplina existente'
    Disciplina.excluir(req.params.id, function (err) {
        if (err) return res.status(500).json(err);
        if (this.changes === 0) return res.status(404).json({ mensagem: 'Disciplina não encontrada' });
        res.json({ mensagem: 'Disciplina removida com sucesso' });
    });
};