const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let tasks = [
    { id: 1, title: 'task 1', description: 'preparation for lab exams' },
    { id: 2, title: 'task 2', description: 'paper correction' },
    { id: 3, title: 'task 3', description: 'Academic Council meeting' },
];

// Get all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Get task by ID
app.get('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find((t) => t.id === id);
    if (!task) {
        res.status(404).json({ message: 'Task not found' });
    } else {
        res.json(task);
    }
});

// Create new task
app.post('/tasks', (req, res) => {
    const { title, description } = req.body;
    const id = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    const newTask = { id, title, description };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Update task
app.put('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, description } = req.body;
    const task = tasks.find((t) => t.id === id);
    if (!task) {
        res.status(404).json({ message: 'Task not found' });
    } else {
        task.title = title;
        task.description = description;
        res.json(task);
    }
});

// Delete task
app.delete('/tasks/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
        res.status(404).json({ message: 'Task not found' });
    } else {
        tasks.splice(index, 1);
        res.json({ message: 'Task deleted' });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
