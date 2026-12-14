import mongoose from 'mongoose';

const courseConfigSchema = new mongoose.Schema({
  courseName: { type: String, required: true, unique: true },
  whatsappTemplate: { type: String, required: true }
});

export default mongoose.model('CourseConfig', courseConfigSchema);
