
const db = require('../database/db');

// Listar todas as turmas
exports.listarTodos = (req, res) => {
    // #swagger.tags = ['Turmas']
    db.all(`
        SELECT turmas.*,
               disciplinas.nome AS nomeDisciplina,
               professores.nome AS nomeProfessor
        FROM turmas
        INNER JOIN disciplinas ON turmas.disciplina_id = disciplinas.id
        INNER JOIN professores ON turmas.professor_id = professores.id
    `, (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        res.json(rows);
    });
};

// Listar turma por ID
exports.listarPorId = (req, res) => {
    // #swagger.tags = ['Turmas']
    const { id } = req.params;

    db.get(`
        SELECT turmas.*,
               disciplinas.nome AS nomeDisciplina,
               professores.nome AS nomeProfessor
        FROM turmas
        INNER JOIN disciplinas ON turmas.disciplina_id = disciplinas.id
        INNER JOIN professores ON turmas.professor_id = professores.id
        WHERE turmas.id = ?
    `, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        if (!row) {
            return res.status(404).json({ mensagem: 'Turma não encontrada.' });
        }
        res.json(row);
    });
};

// Salvar turma
exports.salvar = (req, res) => {
    // #swagger.tags = ['Turmas']
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    db.run(`
        INSERT INTO turmas (codigoTurma, semestre, horario, disciplina_id, professor_id)
        VALUES (?, ?, ?, ?, ?)
    `, [codigoTurma, semestre, horario, disciplina_id, professor_id], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        res.status(201).json({
            id: this.lastID,
            codigoTurma,
            semestre,
            horario,
            disciplina_id,
            professor_id
        });
    });
};

// Editar turma
exports.editar = (req, res) => {
    // #swagger.tags = ['Turmas']
    const { id } = req.params;
    const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;

    db.run(`
        UPDATE turmas
        SET codigoTurma = ?, semestre = ?, horario = ?,
            disciplina_id = ?, professor_id = ?
        WHERE id = ?
    `, [codigoTurma, semestre, horario, disciplina_id, professor_id, id], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Turma não encontrada.' });
        }

        res.json({ mensagem: 'Turma atualizada com sucesso!' });
    });
};

// Deletar turma
exports.deletar = (req, res) => {
    // #swagger.tags = ['Turmas']
    const { id } = req.params;

    db.run('DELETE FROM turmas WHERE id = ?', [id], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Turma não encontrada.' });
        }

        res.json({ mensagem: 'Turma excluída com sucesso!' });
    });
};
