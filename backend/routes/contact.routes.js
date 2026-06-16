const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact.model');
const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message)
      return res.status(400).json({ success: false, message: 'All fields required' });
    const contact = await Contact.create({ name, email, subject, message });
    res.status(201).json({ success: true, message: "We'll reply within 24 hours!", contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const msgs = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: msgs.length, messages: msgs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/reply', protect, authorize('admin'), async (req, res) => {
  try {
    const msg = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'replied', reply: req.body.reply, repliedAt: new Date() },
      { new: true }
    );
    res.json({ success: true, msg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
