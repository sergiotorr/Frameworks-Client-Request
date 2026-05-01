const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

const io = new Server(server, {
  cors: { origin: "*" }
});

let tasks = [];

io.on('connection', (socket) => {
  console.log('🟢 Cliente conectado:', socket.id);
});

app.get('/tasks', (req, res) => res.json(tasks));

app.post('/tasks', (req, res) => {
  const task = {
    id: Date.now().toString(),
    title: req.body.title,
    completed: false
  };

  tasks.push(task);
  io.emit('taskAdded', task);

  res.json(task);
});

app.put('/tasks/:id', (req, res) => {
  const i = tasks.findIndex(t => t.id === req.params.id);
  if (i === -1) return res.sendStatus(404);

  tasks[i].completed = req.body.completed;
  io.emit('taskUpdated', tasks[i]);

  res.json(tasks[i]);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  io.emit('taskDeleted', req.params.id);

  res.json({ ok: true });
});

server.listen(3000, () => {
  console.log('🚀 Backend en http://localhost:3000');
});