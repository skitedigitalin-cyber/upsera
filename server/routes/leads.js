import express from 'express';
import Lead from '../models/Lead.js';
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();

// Credentials come from CLOUDINARY_URL in server/.env (never commit them).
cloudinary.config({ secure: true });

const router = express.Router();

// Get leads (with optional pagination, search, and filters)
router.get('/', async (req, res) => {
  try {
    const { page, limit, search, stage, hasBalance } = req.query;
    
    if (page) {
      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 15;
      const skip = (pageNum - 1) * limitNum;
      
      let query = {};
      if (stage) query.leadStage = stage;
      
      if (hasBalance === 'true') {
        // Enrolled students with balance > 0
        query.leadStage = 'Enrolled';
        query.$expr = { $gt: [ { $ifNull: ["$fullAmount", 0] }, { $ifNull: ["$advanceAmount", 0] } ] };
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { phoneNumber: { $regex: search, $options: 'i' } },
          { courseInterested: { $regex: search, $options: 'i' } }
        ];
      }

      const total = await Lead.countDocuments(query);
      const leads = await Lead.find(query).sort({ date: -1 }).skip(skip).limit(limitNum);
      
      return res.json({ 
        data: leads, 
        totalPages: Math.ceil(total / limitNum), 
        currentPage: pageNum, 
        totalRecords: total 
      });
    } else {
      // Backward compatibility (no pagination)
      const leads = await Lead.find().sort({ date: -1 });
      return res.json(leads);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single lead by ID
router.get('/:id', async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ lead });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new lead
router.post('/', async (req, res) => {
  try {
    const lead = new Lead(req.body);
    const savedLead = await lead.save();
    res.status(201).json(savedLead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Bulk import leads
router.post('/import', async (req, res) => {
  try {
    const { leads } = req.body;
    if (!leads || !Array.isArray(leads)) {
      return res.status(400).json({ message: 'Invalid leads data' });
    }
    const result = await Lead.insertMany(leads);
    res.status(201).json({ message: 'Leads imported', count: result.length });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update call status and descriptions
router.put('/:id/call', async (req, res) => {
  try {
    const updateObj = {};
    for (const key in req.body) {
      updateObj[key] = req.body[key];
    }
    const updateQuery = { $set: updateObj };
    if (req.body.callStatus) {
      updateQuery.$push = { callHistory: { status: req.body.callStatus, date: new Date() } };
    }
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      updateQuery,
      { new: true }
    );
    res.json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update lead stage (Transitions)
router.put('/:id/stage', async (req, res) => {
  try {
    const { paymentScreenshotBase64, ...rest } = req.body;
    let updateData = { ...rest };

    if (paymentScreenshotBase64) {
      console.log('Uploading screenshot to Cloudinary...');
      console.log('Cloudinary config:', cloudinary.config().cloud_name);
      const uploadResponse = await cloudinary.uploader.upload(paymentScreenshotBase64, {
        folder: 'upsera_receipts'
      });
      console.log('Upload success:', uploadResponse.secure_url);
      updateData.paymentScreenshot = uploadResponse.secure_url;
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    );
    res.json(lead);
  } catch (error) {
    console.error('Stage update error:', error.message);
    res.status(400).json({ message: error.message });
  }
});

// Delete a lead
router.delete('/:id', async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: 'Lead deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
