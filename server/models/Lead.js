import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  // Basic Info
  salesAgentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  date: { type: Date, default: Date.now },
  name: { type: String, required: true },
  email: { type: String },
  location: { type: String },
  degree: { type: String },
  collegeName: { type: String },
  yearOfPassing: { type: String },
  phoneNumber: { type: String, required: true },
  whatsappNumber: { type: String },
  leadSource: { type: String },
  courseInterested: { type: String },
  courseDuration: { type: String },
  billingAddress: { type: String },

  // Lead Stages (Tabs)
  leadStage: { 
    type: String, 
    enum: ['Lead', 'Demo Scheduled', 'Follow-up', 'Enrolled', 'Dropped'], 
    default: 'Lead' 
  },

  // Call Status (Kanban)
  callStatus: { 
    type: String, 
    enum: ['New', 'Callback (1)', 'Callback (2)', 'Callback (3)', 'Callback (4)', 'Callback (5)', 'Not Attend', 'Dropped'],
    default: 'New'
  },

  // Callback Tracking
  callbackAlertDate: { type: Date },
  callbackAlertTime: { type: String },
  callback1Description: { type: String },
  callback2Description: { type: String },
  callback3Description: { type: String },
  callback4Description: { type: String },
  callback5Description: { type: String },

  // Stage-Specific Details
  demoDetails: { type: String },
  demoNotes: { type: String },
  demoAlertDate: { type: Date },
  demoAlertTime: { type: String },
  
  followupDetails: { type: String },
  followupNotes: { type: String },
  followupAlertDate: { type: Date },
  followupAlertTime: { type: String },

  // Conversion Data
  fullAmount: { type: Number },
  advanceAmount: { type: Number, default: 0 },
  screenshotAdvance: { type: Number }, // Amount entered by sales person during conversion
  paymentScreenshot: { type: String },

  // Reject/Drop Data
  dropReason: { type: String },
  droppedFromStage: { type: String }
});

export default mongoose.model('Lead', leadSchema);
