const Curso = require('../models/Curso');

exports.listar = (req, res) => {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Lista todos os cursos cadastrados'
    Curso.listarTodos((err, cursos) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(200).json(cursos);
    });
};

exports.buscarPorId = (req, res) => {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Busca um curso por ID'
    Curso.buscarPorId(req.params.id, (err, curso) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!curso) return res.status(404).json({ erro: 'Curso não encontrado.' });
        res.status(200).json(curso);
    });
};

exports.criar = (req, res) => {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Cria um novo curso'
    const { nome, cargaHoraria, turno } = req.body;

    if (!nome) {
        return res.status(400).json({ erro: 'O nome do curso é obrigatório.' });
    }

    Curso.criar({ nome, cargaHoraria, turno }, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(201).json({
            id: this.lastID,
            nome,
            cargaHoraria,
            turno
        });
    });
};

exports.atualizar = (req, res) => {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Atualiza um curso existente'
    const { nome, cargaHoraria, turno } = req.body;

    Curso.atualizar(req.params.id, { nome, cargaHoraria, turno }, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) {
            return res.status(404).json({ erro: 'Curso não encontrado.' });
        }
        res.status(200).json({
            id: Number(req.params.id),
            nome,
            cargaHoraria,
            turno
        });
    });
};

exports.excluir = (req, res) => {
    // #swagger.tags = ['Cursos']
    // #swagger.summary = 'Exclui um curso existente'
    Curso.excluir(req.params.id, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) {
            return res.status(404).json({ erro: 'Curso não encontrado.' });
        }
        res.status(200).json({ mensagem: 'Curso removido com sucesso!' });
    });
};