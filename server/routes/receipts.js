import express from 'express';
import Receipt from '../models/Receipt.js';
import Transaction from '../models/Transaction.js';
import Lead from '../models/Lead.js';

const router = express.Router();

// Get next receipt number
router.get('/next-number', async (req, res) => {
  try {
    const count = await Receipt.countDocuments();
    const nextNumber = `UPS${(count + 1).toString().padStart(4, '0')}`;
    res.json({ nextNumber });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all receipts (with optional pagination)
router.get('/', async (req, res) => {
  try {
    const { page, limit } = req.query;
    if (page) {
      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 15;
      const skip = (pageNum - 1) * limitNum;

      const total = await Receipt.countDocuments();
      const receipts = await Receipt.find().sort({ date: -1 }).skip(skip).limit(limitNum);

      return res.json({
        data: receipts,
        totalPages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        totalRecords: total
      });
    } else {
      const receipts = await Receipt.find().sort({ date: -1 });
      return res.json(receipts);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new receipt
router.post('/', async (req, res) => {
  const { receiptNumber, date, studentName, address, course, days, totalAmount, previouslyPaid, advancePaid, leadId } = req.body;
  const balance = Number(totalAmount || 0) - (Number(previouslyPaid || 0) + Number(advancePaid || 0));

  try {
    const newReceipt = new Receipt({
      receiptNumber,
      date,
      studentName,
      address,
      course,
      days,
      totalAmount,
      previouslyPaid: previouslyPaid || 0,
      advancePaid, // representing amount paid now
      balance,
      leadId,
      paymentHistory: [{ amount: advancePaid, notes: 'Payment' }]
    });

    const savedReceipt = await newReceipt.save();

    // Log this payment as income in Transactions
    if (advancePaid > 0) {
      const transaction = new Transaction({
        type: 'Income',
        amount: advancePaid,
        description: `Payment for ${course} by ${studentName}`,
        receiptId: savedReceipt._id
      });
      await transaction.save();
    }

    // Update the Lead's advanceAmount (total paid), courseDuration, and billingAddress
    if (leadId) {
      let updateQuery = { $inc: { advanceAmount: Number(advancePaid || 0) } };
      let setFields = {};
      if (days) setFields.courseDuration = days;
      if (address) setFields.billingAddress = address;
      
      if (Object.keys(setFields).length > 0) {
        updateQuery.$set = setFields;
      }
      await Lead.findByIdAndUpdate(leadId, updateQuery);
    }

    res.status(201).json(savedReceipt);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add payment to existing receipt
router.post('/:id/pay', async (req, res) => {
  const { amount, notes } = req.body;
  
  try {
    const receipt = await Receipt.findById(req.params.id);
    if (!receipt) return res.status(404).json({ message: 'Receipt not found' });

    receipt.balance -= amount;
    receipt.paymentHistory.push({ amount, notes: notes || 'Installment Payment' });
    
    await receipt.save();

    // Log this payment as income
    const transaction = new Transaction({
      type: 'Income',
      amount: amount,
      description: `Installment payment for ${receipt.course} by ${receipt.studentName}: ${notes || ''}`,
      receiptId: receipt._id
    });
    await transaction.save();

    res.json(receipt);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update receipt details
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { date, studentName, address, course, days, totalAmount, advancePaid, previouslyPaid } = req.body;

  try {
    const existingReceipt = await Receipt.findById(id);
    if (!existingReceipt) return res.status(404).json({ message: 'Receipt not found' });

    const oldAdvancePaid = Number(existingReceipt.advancePaid || 0);
    const newAdvancePaid = Number(advancePaid || 0);
    const diff = newAdvancePaid - oldAdvancePaid;

    const balance = Number(totalAmount || 0) - (Number(previouslyPaid || 0) + newAdvancePaid);

    existingReceipt.date = date;
    existingReceipt.studentName = studentName;
    existingReceipt.address = address;
    existingReceipt.course = course;
    existingReceipt.days = days;
    existingReceipt.totalAmount = totalAmount;
    existingReceipt.advancePaid = newAdvancePaid;
    existingReceipt.previouslyPaid = previouslyPaid;
    existingReceipt.balance = balance;
    
    await existingReceipt.save();

    // Update corresponding transaction if advancePaid changed
    if (diff !== 0) {
      await Transaction.findOneAndUpdate({ receiptId: id }, { $set: { amount: newAdvancePaid } });
    }

    // Update Lead if leadId exists
    if (existingReceipt.leadId && diff !== 0) {
      await Lead.findByIdAndUpdate(existingReceipt.leadId, { $inc: { advanceAmount: diff } });
    }

    res.json(existingReceipt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
