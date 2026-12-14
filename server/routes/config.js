import express from 'express';
import CourseConfig from '../models/CourseConfig.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const configs = await CourseConfig.find();
    res.json(configs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { courseName, whatsappTemplate } = req.body;
    let config = await CourseConfig.findOne({ courseName });
    if (config) {
      config.whatsappTemplate = whatsappTemplate;
      await config.save();
    } else {
      config = new CourseConfig({ courseName, whatsappTemplate });
      await config.save();
    }
    res.json(config);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
