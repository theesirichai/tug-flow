// server/controllers/eventController.js

const Event = require('../models/Event');

// @route   GET /api/events
// @desc    Get all events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date_time: 1 });
    res.json(events);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   PATCH /api/events/:id/register
// @desc    Register a user for an event
// @access  Private
exports.registerEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // 1. ตรวจสอบว่าลงทะเบียนไปแล้วหรือไม่
    if (event.registered_players.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }
    
    // 2. ตรวจสอบว่าเต็มหรือยัง
    if (event.registered_players.length >= event.max_players) {
        return res.status(400).json({ message: 'Registration is full' });
    }

    // 3. ลงทะเบียน
    event.registered_players.push(req.user.id);
    await event.save();
    
    res.json({ message: 'Registered successfully', event });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @route   PATCH /api/events/:id/unregister
// @desc    Unregister a user from an event
// @access  Private
exports.unregisterEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // 1. ตรวจสอบว่าเคยลงทะเบียนหรือไม่
        if (!event.registered_players.includes(req.user.id)) {
            return res.status(400).json({ message: 'Not registered for this event' });
        }

        // 2. ยกเลิกการลงทะเบียน
        event.registered_players = event.registered_players.filter(
            (userId) => userId.toString() !== req.user.id
        );
        await event.save();
        
        res.json({ message: 'Unregistered successfully', event });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};