const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let expenses = [];
let nextId = 1;

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.get('/api/expenses', (req, res) => res.json(expenses));
app.post('/api/expenses', (req, res) => {
  const { title, amount, category } = req.body;
  if (!title || amount == null || !category) return res.status(400).json({ message: 'Missing fields' });
  const exp = { _id: String(nextId++), title, amount: Number(amount), category, date: new Date().toISOString() };
  expenses.unshift(exp);
  res.status(201).json(exp);
});
app.delete('/api/expenses/:id', (req, res) => {
  const idx = expenses.findIndex(e => e._id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  expenses.splice(idx, 1);
  res.json({ message: 'Deleted' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on ${PORT}`));
