const express = require('express');

const app = express();

const PORT = 3000;


app.use(express.json());


let tasks = [];
let taskIdCounter = 1;


app.post('/tasks', (req, res) => {
    const { task, responsible, due_date } = req.body;

    
    if (!task || !responsible || !due_date) {
        return res.status(400).json({ error: 'Dados incompletos. É necessário fornecer "task", "responsible" e "due_date".' });
    }

    const newTask = {
        id: taskIdCounter,
        task: task,
        responsible: responsible,
        due_date: due_date,
        status: 'Pendente'
    };

    tasks.push(newTask);
    taskIdCounter++;
    res.status(201).json(newTask);
});


app.get('/tasks', (req, res) => {
    res.status(200).json(tasks);
});


app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { task, responsible, due_date, status } = req.body;

    const taskToUpdate = tasks.find(t => t.id === parseInt(id));

    if (!taskToUpdate) {
        return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }

    
    taskToUpdate.task = task || taskToUpdate.task;
    taskToUpdate.responsible = responsible || taskToUpdate.responsible;
    taskToUpdate.due_date = due_date || taskToUpdate.due_date;
    taskToUpdate.status = status || taskToUpdate.status;

    res.status(200).json(taskToUpdate);
});


app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const initialLength = tasks.length;

    tasks = tasks.filter(t => t.id !== parseInt(id));

    if (tasks.length === initialLength) {
        return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }

    res.status(200).json({ message: 'Tarefa excluída com sucesso.' });
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});