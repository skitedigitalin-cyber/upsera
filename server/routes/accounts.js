import express from 'express';
import Transaction from '../models/Transaction.js';

const router = express.Router();

// Get all transactions (with optional pagination)
router.get('/transactions', async (req, res) => {
  try {
    const { page, limit } = req.query;
    if (page) {
      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 15;
      const skip = (pageNum - 1) * limitNum;

      const total = await Transaction.countDocuments();
      const transactions = await Transaction.find().sort({ date: -1 }).skip(skip).limit(limitNum);

      return res.json({
        data: transactions,
        totalPages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        totalRecords: total
      });
    } else {
      const transactions = await Transaction.find().sort({ date: -1 });
      return res.json(transactions);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a generic transaction (Income/Expense not tied to receipt)
router.post('/transaction', async (req, res) => {
  const { type, amount, description } = req.body;
  try {
    const newTransaction = new Transaction({ type, amount, description });
    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get financial summary (Profit Graph data)
router.get('/summary', async (req, res) => {
  try {
    const transactions = await Transaction.find();
    
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
      if (t.type === 'Income') totalIncome += t.amount;
      if (t.type === 'Expense') totalExpense += t.amount;
    });

    res.json({
      totalIncome,
      totalExpense,
      profit: totalIncome - totalExpense
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a transaction (and its associated receipt if applicable)
router.delete('/transactions/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

    // If it's linked to a receipt, the user requested to delete the receipt and all its records
    if (transaction.receiptId) {
      const Receipt = (await import('../models/Receipt.js')).default;
      const receiptToDelete = await Receipt.findById(transaction.receiptId);
      
      if (receiptToDelete) {
        // Reverse the amount paid in this receipt from the Lead's advanceAmount
        if (receiptToDelete.leadId) {
          const Lead = (await import('../models/Lead.js')).default;
          await Lead.findByIdAndUpdate(receiptToDelete.leadId, {
            $inc: { advanceAmount: -Number(receiptToDelete.advancePaid || 0) }
          });
        }
        await Receipt.findByIdAndDelete(transaction.receiptId);
      }
      // Delete all transactions linked to this receipt (including this one)
      await Transaction.deleteMany({ receiptId: transaction.receiptId });
    } else {
      // Just delete this manual transaction
      await Transaction.findByIdAndDelete(req.params.id);
    }

    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
