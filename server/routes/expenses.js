const express = require('express');
const Expense = require('../models/Expense');

const router = express.Router();
const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'];
const maxAmount = 1_000_000;

router.get('/', async (req, res, next) => {
  try {
    const { month, category, search } = req.query;
    const filter = {};
    if (month !== undefined) {
      if (typeof month !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
        return res.status(400).json({ message: 'Month must use YYYY-MM format.' });
      }
      const start = new Date(`${month}-01T00:00:00.000Z`);
      const end = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
      filter.date = { $gte: start, $lt: end };
    }
    if (category !== undefined) {
      if (typeof category !== 'string' || !categories.includes(category)) {
        return res.status(400).json({ message: 'Choose a valid category.' });
      }
      filter.category = category;
    }
    if (search !== undefined) {
      if (typeof search !== 'string' || search.length > 80) {
        return res.status(400).json({ message: 'Search must be 80 characters or fewer.' });
      }
      if (search.trim()) filter.title = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 }).limit(500);
    res.json(expenses);
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const { title, amount, category, date, note = '' } = req.body;
    if (typeof title !== 'string' || !title.trim()) return res.status(400).json({ message: 'Please enter an expense name.' });
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0 || Number(amount) > maxAmount) return res.status(400).json({ message: `Amount must be greater than zero and no more than ${maxAmount}.` });
    if (!categories.includes(category)) return res.status(400).json({ message: 'Choose a valid category.' });
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00.000Z`)) || new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date) {
      return res.status(400).json({ message: 'Choose a valid date.' });
    }
    if (typeof note !== 'string' || note.length > 240) return res.status(400).json({ message: 'Note must be 240 characters or fewer.' });
    const expense = await Expense.create({ title: title.trim(), amount: Number(amount), category, date: new Date(date), note });
    res.status(201).json(expense);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    if (!/^[a-f\d]{24}$/i.test(req.params.id)) return res.status(400).json({ message: 'Invalid expense id.' });
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found.' });
    res.json({ message: 'Expense deleted.' });
  } catch (error) { next(error); }
});

module.exports = router;
