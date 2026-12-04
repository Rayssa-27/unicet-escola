const db = require('../database/db');
class FrequenciaController {
 listarTodos(req, res) {
 // #swagger.tags = ['Frequência']
 db.all('SELECT * FROM frequencias', [], (err, rows) => {
 if (err) return res.status(500).json({ erro: err.message });
 res.json(rows);
 });
 }
 listarPorMatricula(req, res) {
 // #swagger.tags = ['Frequência']
 const sql = `
 SELECT f.id, f.dataAula, f.presente,
 a.nome AS nomeEstudante, t.codigoTurma
 FROM frequencias f
 INNER JOIN matriculas m ON m.id = f.matricula_id
 INNER JOIN alunos a ON a.id = m.aluno_id
 INNER JOIN turmas t ON t.id = f.turma_id
 WHERE f.matricula_id = ?
 ORDER BY f.dataAula
 `;
 db.all(sql, [req.params.matricula_id], (err, rows) => {
 if (err) return res.status(500).json({ erro: err.message });
 res.json(rows);
 });
 }
 salvar(req, res) {
 // #swagger.tags = ['Frequência']
 const { matricula_id, turma_id, dataAula, presente } = req.body;
 if (presente !== 0 && presente !== 1) {
 return res.status(400).json({
 mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
 });
 }
 const sql = `INSERT INTO frequencias
 (matricula_id, turma_id, dataAula, presente) VALUES (?, ?, ?, ?)`;
 db.run(sql, [matricula_id, turma_id, dataAula, presente], function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 res.status(201).json({ id: this.lastID, ...req.body });
 });
 }
 editar(req, res) {
 // #swagger.tags = ['Frequência']
 const { matricula_id, turma_id, dataAula, presente } = req.body;
 if (presente !== 0 && presente !== 1) {
 return res.status(400).json({
 mensagem: 'O campo presente deve ser 1 (Presente) ou 0 (Falta).'
 });
 }
 const sql = `UPDATE frequencias SET matricula_id=?, turma_id=?,
 dataAula=?, presente=? WHERE id=?`;
 db.run(sql, [matricula_id, turma_id, dataAula, presente, req.params.id],
 function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 if (!this.changes) return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
 res.json({ mensagem: 'Frequência atualizada.' });
 });
 }
 deletar(req, res) {
 // #swagger.tags = ['Frequência']
 db.run('DELETE FROM frequencias WHERE id = ?', [req.params.id], function(err) {
 if (err) return res.status(400).json({ erro: err.message });
 if (!this.changes) return res.status(404).json({ mensagem: 'Frequência não encontrada.' });
 res.json({ mensagem: 'Frequência excluída.' });
 });
 }
}
module.exports = new FrequenciaController();
