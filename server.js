const express = require('express');

const estudantesRoutes = require('./src/routes/EstudanteRoutes');
const cursoRoutes = require('./src/routes/CursoRoutes');
const disciplinaRoutes = require('./src/routes/DisciplinaRoutes');
const matriculaRoutes = require('./src/routes/MatriculaRoutes');
const professorRoutes = require('./src/routes/ProfessorRoutes');
const notaRoutes = require('./src/routes/NotaRoutes');
const turmaRoutes = require('./src/routes/TurmaRoutes');
const frequenciaRoutes = require('./src/routes/FrequenciaRoutes');
const laboratorioRoutes = require('./src/routes/LaboratorioRoutes');


const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/estudantes', estudantesRoutes);
app.use('/cursos', cursoRoutes);
app.use('/disciplinas', disciplinaRoutes);
app.use('/matriculas', matriculaRoutes);
app.use('/professores', professorRoutes);
app.use('/frequencias', frequenciaRoutes);
app.use('/notas', notaRoutes);
app.use('/turma', turmaRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});