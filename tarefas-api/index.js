const express = require('express');
const app = express();

app.use(express.json());

const tarefasRoutes = require('./routes/tarefas');
app.use('/tarefas', tarefasRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});