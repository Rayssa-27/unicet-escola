const Estudante = require('../models/Estudante');

exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Lista todos os estudantes cadastrados'
    Estudante.listarTodos((err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        return res.status(200).json(rows);
    });
};

exports.listarPorId = (req, res) => {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Busca um estudante por ID'
    const { id } = req.params;
    Estudante.listarPorId(id, (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ erro: 'Estudante não encontrado.' });
        return res.status(200).json(row);
    });
};

exports.salvar = (req, res) => {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Cria um novo estudante'
    const { nome, dataNascimento, telefone } = req.body;
    if (!nome || !dataNascimento) {
        return res.status(400).json({ erro: 'Nome e dataNascimento são obrigatórios.' });
    }

    Estudante.salvar({ nome, dataNascimento, telefone }, function (err) {
        if (err) return res.status(500).json({ erro: err.message });

        // this.lastID retorna o ID gerado pelo banco
        return res.status(201).json({
            id: this.lastID,
            nome,
            dataNascimento,
            telefone
        });
    });
};

exports.editar = (req, res) => {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Atualiza um estudante existente'
    const { id } = req.params;
    const { nome, dataNascimento, telefone } = req.body;

    Estudante.editar(id, { nome, dataNascimento, telefone }, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) return res.status(404).json({ erro: 'Estudante não encontrado.' });
        return res.status(200).json({ id, nome, dataNascimento, telefone });
    });
};

exports.deletar = (req, res) => {
    // #swagger.tags = ['Estudantes']
    // #swagger.summary = 'Exclui um estudante existente'
    const { id } = req.params;
    Estudante.deletar(id, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) return res.status(404).json({ erro: 'Estudante não encontrado.' });
        return res.status(200).json({ mensagem: 'Estudante removido com sucesso!' });
    });
};