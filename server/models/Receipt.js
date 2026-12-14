import mongoose from 'mongoose';

const receiptSchema = new mongoose.Schema({
  receiptNumber: { type: String, unique: true },
  studentName: { type: String, required: true },
  address: { type: String },
  course: { type: String, required: true },
  days: { type: String },
  totalAmount: { type: Number, required: true },
  previouslyPaid: { type: Number, default: 0 },
  advancePaid: { type: Number, required: true }, // This will now represent 'Amount Paid Now'
  balance: { type: Number, required: true },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
  paymentHistory: [{
    amount: Number,
    date: { type: Date, default: Date.now },
    notes: String
  }],
  date: { type: Date, default: Date.now }
});

// Auto-generate receipt number before saving
receiptSchema.pre('save', async function() {
  if (!this.receiptNumber) {
    const count = await this.constructor.countDocuments();
    this.receiptNumber = `UPS${(count + 1).toString().padStart(4, '0')}`;
  }
});

export default mongoose.model('Receipt', receiptSchema);
