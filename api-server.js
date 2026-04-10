const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// In-memory task storage
let tasks = [
  { id: '1', title: 'Complete Lab Setup', description: 'Set up the initial React project structure' },
  { id: '2', title: 'API Integration', description: 'Connect frontend to backend API' },
  { id: '3', title: 'Task Management', description: 'Implement create, read, update, delete functionality' }
];

// Get all tasks
app.get('/api/tasks', (req, res) => {
  console.log('GET /api/tasks');
  res.json(tasks);
});

// Get task by ID
app.get('/api/tasks/:id', (req, res) => {
  console.log(`GET /api/tasks/${req.params.id}`);
  const task = tasks.find(t => t.id === req.params.id);
  if (task) {
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Create new task
app.post('/api/tasks', (req, res) => {
  console.log('POST /api/tasks', req.body);
  const newTask = {
    id: Date.now().toString(),
    title: req.body.title,
    description: req.body.description || ''
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  console.log(`PUT /api/tasks/${req.params.id}`, req.body);
  const task = tasks.find(t => t.id === req.params.id);
  if (task) {
    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    res.json(task);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  console.log(`DELETE /api/tasks/${req.params.id}`);
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index !== -1) {
    const deletedTask = tasks.splice(index, 1);
    res.json({ success: true, deletedTask: deletedTask[0] });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'API Server is running', timestamp: new Date() });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`\n✅ API Server is running on http://localhost:${PORT}`);
  console.log(`📋 Students can now create, read, update, and delete tasks\n`);
});
