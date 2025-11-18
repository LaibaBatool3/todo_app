const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
let todos = [
  { id: 1, task: "Study Node.js" },
  { id: 2, task: "Complete Assignment" }
];
app.get('/', (req, res) => {
  res.send('Todo API is running');
});

app.get('/todos', (req, res) => {
  res.json(todos);
});
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  res.json(todo || { error: 'Todo not found' });
});

app.post('/todos', (req, res) => {
  const task = req.body.task;
  if (!task) return res.json({ error: 'Task is required' });

  const newTodo = { id: todos.length + 1, task };
  todos.push(newTodo);
  res.json(newTodo);
});

app.patch('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.json({ error: 'Todo not found' });

  if (req.body.task) todo.task = req.body.task;
  res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return res.json({ error: 'Todo not found' });

  const deleted = todos.splice(index, 1);
  res.json(deleted[0]);
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
