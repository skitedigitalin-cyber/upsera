import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  type: { type: String, enum: ['Income', 'Expense'], required: true },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  receiptId: { type: mongoose.Schema.Types.ObjectId, ref: 'Receipt', default: null }, // If it's a payment from a receipt
  date: { type: Date, default: Date.now }
});

export default mongoose.model('Transaction', transactionSchema);
