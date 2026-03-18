const express = require('express');
const router = express.Router();

let tarefas = [];
let id = 1;

// Criar tarefa
router.post('/', (req, res) => {
    const { titulo } = req.body;

    if (!titulo) {
        return res.status(400).json({ erro: 'Título obrigatório' });
    }

    const novaTarefa = {
        id: id++,
        titulo
    };

    tarefas.push(novaTarefa);
    res.status(201).json(novaTarefa);
});

// Listar tarefas
router.get('/', (req, res) => {
    res.json(tarefas);
});

// Atualizar tarefa
router.put('/:id', (req, res) => {
    const tarefa = tarefas.find(t => t.id == req.params.id);

    if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }

    tarefa.titulo = req.body.titulo || tarefa.titulo;

    res.json(tarefa);
});

// Deletar tarefa
router.delete('/:id', (req, res) => {
    tarefas = tarefas.filter(t => t.id != req.params.id);
    res.json({ mensagem: 'Tarefa deletada' });
});

module.exports = router;