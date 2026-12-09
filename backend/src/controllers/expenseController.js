const Expense = require('../models/Expense');

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.createExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    if (!title || amount == null || !category) return res.status(400).json({ message: 'Missing fields' });
    const exp = await Expense.create({ title, amount, category });
    res.status(201).json(exp);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.deleteExpense = async (req, res) => {
  try {
    const exp = await Expense.findByIdAndDelete(req.params.id);
    if (!exp) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
};
