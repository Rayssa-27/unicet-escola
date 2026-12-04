const Laboratorio = require('../models/Laboratorio');

exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Laboratórios']
    // #swagger.summary = 'Lista todos os laboratórios cadastrados'
    Laboratorio.listarTodos((err, rows) => {
        if (err) return res.status(500).json({ erro: err.message });
        return res.status(200).json(rows);
    });
};

exports.listarPorId = (req, res) => {
    // #swagger.tags = ['Laboratórios']
    // #swagger.summary = 'Busca um laboratório pelo ID'
    Laboratorio.listarPorId(req.params.id, (err, row) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (!row) return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
        return res.status(200).json(row);
    });
};

exports.salvar = (req, res) => {
    // #swagger.tags = ['Laboratórios']
    // #swagger.summary = 'Cadastra um novo laboratório'
    const { nome, capacidade, localizacao, disponivel } = req.body;

    if (!nome || capacidade == null || !localizacao) {
        return res.status(400).json({
            mensagem: 'Nome, capacidade e localização são obrigatórios.'
        });
    }

    Laboratorio.salvar({ nome, capacidade, localizacao, disponivel }, function (err) {
        if (err) return res.status(400).json({ erro: err.message });
        return res.status(201).json({
            id: this.lastID,
            nome,
            capacidade,
            localizacao,
            disponivel: disponivel ?? 1
        });
    });
};

exports.editar = (req, res) => {
    // #swagger.tags = ['Laboratórios']
    // #swagger.summary = 'Atualiza um laboratório existente'
    const { nome, capacidade, localizacao, disponivel } = req.body;

    Laboratorio.editar(
        req.params.id,
        { nome, capacidade, localizacao, disponivel },
        function (err) {
            if (err) return res.status(400).json({ erro: err.message });
            if (this.changes === 0) {
                return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
            }
            return res.status(200).json({
                id: Number(req.params.id),
                nome,
                capacidade,
                localizacao,
                disponivel
            });
        }
    );
};

exports.deletar = (req, res) => {
    // #swagger.tags = ['Laboratórios']
    // #swagger.summary = 'Remove um laboratório existente'
    Laboratorio.deletar(req.params.id, function (err) {
        if (err) return res.status(500).json({ erro: err.message });
        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Laboratório não encontrado.' });
        }
        return res.status(200).json({ mensagem: 'Laboratório removido com sucesso!' });
    });
};