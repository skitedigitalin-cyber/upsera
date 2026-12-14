import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true, unique: true },
  description: { type: String },
  addedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Course', courseSchema);
