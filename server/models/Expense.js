const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 80 },
  amount: { type: Number, required: true, min: 0.01, max: 1_000_000 },
  category: { type: String, required: true, enum: ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'] },
  date: { type: Date, required: true },
  note: { type: String, trim: true, maxlength: 240, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);
