// In-memory todos. Replace with DB later.
let todos = [
  { id: 1, text: 'Learn Node.js', done: false },
];

// Controller functions (business logic)
exports.list = (req, res) => {
  res.json(todos);
};

exports.get = (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
};

exports.create = (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Field "text" is required' });
  const newTodo = { id: Date.now(), text, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
};

exports.update = (req, res) => {
  const id = Number(req.params.id);
  const idx = todos.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Todo not found' });

  const { text, done } = req.body;
  // Only update provided fields
  if (typeof text !== 'undefined') todos[idx].text = text;
  if (typeof done !== 'undefined') todos[idx].done = !!done;

  res.json(todos[idx]);
};

exports.remove = (req, res) => {
  const id = Number(req.params.id);
  const prevLen = todos.length;
  todos = todos.filter(t => t.id !== id);
  if (todos.length === prevLen) return res.status(404).json({ error: 'Todo not found' });
  res.status(204).send();
};
