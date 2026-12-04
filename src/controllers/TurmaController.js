const Turma = require('../models/Turma');

exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Lista todas as turmas cadastradas'
    Turma.listarTodos((err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(rows);
    });
};

exports.listarPorId = (req, res) => {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Busca uma turma pelo ID'
    Turma.listarPorId(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: 'Turma não encontrada.' });
        res.json(row);
    });
};

exports.salvar = (req, res) => {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Cria uma nova turma'
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    Turma.salvar(
        { codigoTurma, semestre, horario, disciplina_id, professor_id },
        function (err) {
            if (err) return res.status(400).json({ erro: err.message });
            res.status(201).json({ id: this.lastID, ...req.body });
        }
    );
};

exports.editar = (req, res) => {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Atualiza uma turma existente'
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    Turma.editar(
        req.params.id,
        { codigoTurma, semestre, horario, disciplina_id, professor_id },
        function (err) {
            if (err) return res.status(400).json({ erro: err.message });
            if (!this.changes) {
                return res.status(404).json({ mensagem: 'Turma não encontrada.' });
            }
            res.json({ mensagem: 'Turma atualizada.' });
        }
    );
};

exports.deletar = (req, res) => {
    // #swagger.tags = ['Turmas']
    // #swagger.summary = 'Exclui uma turma existente'
    Turma.deletar(req.params.id, function (err) {
        if (err) return res.status(400).json({ erro: err.message });
        if (!this.changes) {
            return res.status(404).json({ mensagem: 'Turma não encontrada.' });
        }
        res.json({ mensagem: 'Turma excluída.' });
    });
};