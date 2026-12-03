const db = require('../database/db');

// Listar todas as frequências
exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Frequência']
    db.all('SELECT * FROM frequencias', (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        res.json(rows);
    });
};

// Salvar frequência
exports.salvar = (req, res) => {
    // #swagger.tags = ['Frequência']
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (presente !== 0 && presente !== 1) {
        return res.status(400).json({
            mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
        });
    }

    db.run(`
        INSERT INTO frequencias (matricula_id, turma_id, dataAula, presente)
        VALUES (?, ?, ?, ?)
    `, [matricula_id, turma_id, dataAula, presente], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        res.status(201).json({
            id: this.lastID,
            matricula_id,
            turma_id,
            dataAula,
            presente
        });
    });
};

// Editar frequência
exports.editar = (req, res) => {
    // #swagger.tags = ['Frequência']
    const { id } = req.params;
    const { matricula_id, turma_id, dataAula, presente } = req.body;

    if (presente !== 0 && presente !== 1) {
        return res.status(400).json({
            mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
        });
    }

    db.run(`
        UPDATE frequencias
        SET matricula_id = ?, turma_id = ?, dataAula = ?, presente = ?
        WHERE id = ?
    `, [matricula_id, turma_id, dataAula, presente, id], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
        }

        res.json({ mensagem: 'Frequência atualizada com sucesso!' });
    });
};

// Deletar frequência
exports.deletar = (req, res) => {
    // #swagger.tags = ['Frequência']
    const { id } = req.params;

    db.run('DELETE FROM frequencias WHERE id = ?', [id], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
        }

        res.json({ mensagem: 'Frequência excluída com sucesso!' });
    });
};

// Listar frequência por matrícula
exports.listarPorMatricula = (req, res) => {
    // #swagger.tags = ['Frequência']
    const { matricula_id } = req.params;

    db.all(`
        SELECT
            frequencias.id,
            estudantes.nome AS nomeEstudante,
            turmas.codigoTurma,
            frequencias.dataAula,
            frequencias.presente
        FROM frequencias
        INNER JOIN matriculas ON frequencias.matricula_id = matriculas.id
        INNER JOIN estudantes ON matriculas.estudante_id = estudantes.id
        INNER JOIN turmas ON frequencias.turma_id = turmas.id
        WHERE frequencias.matricula_id = ?
    `, [matricula_id], (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        res.json(rows);
    });
};
