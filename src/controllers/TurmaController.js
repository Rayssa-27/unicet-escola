const db = require('../database/db');
class TurmaController {
 listarTodos(req, res) {
 // #swagger.tags = ['Turmas']
 const sql = `
 SELECT t.*, d.nome AS nomeDisciplina, p.nome AS nomeProfessor
 FROM turmas t
 INNER JOIN disciplinas d ON d.id = t.disciplina_id
 INNER JOIN professores p ON p.id = t.professor_id
 `;
 db.all(sql, [], (err, rows) => {
 if (err) return res.status(500).json({ erro: err.message });
 res.json(rows);
 });
 }
 listarPorId(req, res) {
 // #swagger.tags = ['Turmas']
 const sql = `
 SELECT t.*, d.nome AS nomeDisciplina, p.nome AS nomeProfessor
 FROM turmas t
 INNER JOIN disciplinas d ON d.id = t.disciplina_id
 INNER JOIN professores p ON p.id = t.professor_id
 WHERE t.id = ?
 `;
 db.get(sql, [req.params.id], (err, row) => {
 if (err) return res.status(500).json({ erro: err.message });
 if (!row) return res.status(404).json({ mensagem: 'Turma não encontrada.' });
 res.json(row);
 });
 }
 salvar(req, res) {
 // #swagger.tags = ['Turmas']
 const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;
 const sql = `INSERT INTO turmas
 (codigoTurma, semestre, horario, disciplina_id, professor_id)
 VALUES (?, ?, ?, ?, ?)`;
 db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id],
 function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 res.status(201).json({ id: this.lastID, ...req.body });
 });
 }
 editar(req, res) {
 // #swagger.tags = ['Turmas']
 const { codigoTurma, semestre, horario, disciplina_id, professor_id } = req.body;
 const sql = `UPDATE turmas SET codigoTurma=?, semestre=?, horario=?,
 disciplina_id=?, professor_id=? WHERE id=?`;
 db.run(sql, [codigoTurma, semestre, horario, disciplina_id, professor_id, req.params.id],
 function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 if (!this.changes) return res.status(404).json({ mensagem: 'Turma não encontrada.' });
 res.json({ mensagem: 'Turma atualizada.' });
 });
 }
 deletar(req, res) {
 // #swagger.tags = ['Turmas']
 db.run('DELETE FROM turmas WHERE id = ?', [req.params.id], function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 if (!this.changes) return res.status(404).json({ mensagem: 'Turma não encontrada.' });
 res.json({ mensagem: 'Turma excluída.' });
 });
 }
}
module.exports = new TurmaController();