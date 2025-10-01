// server/routes/event.js - ฉบับสมบูรณ์และถูกต้องตามหลักการ

const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // นำเข้า Auth Middleware
const Event = require('../models/Event');

// --- 1. [GET] ดูรายการนัดเตะทั้งหมด (ทุกคนดูได้) ---
router.get('/', async (req, res) => {
    try {
        // ดึงกิจกรรมทั้งหมด และดึงข้อมูลผู้ใช้ที่ลงทะเบียนมาด้วย (เฉพาะ username)
        const events = await Event.find()
            .populate('registered_players', 'username'); 

        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error retrieving events.');
    }
});

// --- 2. [POST] ลงทะเบียนเข้าร่วม (ต้อง Login) ---
router.post('/register/:eventId', auth, async (req, res) => {
    try {
        const eventId = req.params.eventId;
        const userId = req.user.id; // ได้ User ID จาก Token

        const event = await Event.findById(eventId); // ใช้ findById ที่ถูกต้อง
        if (!event) {
            return res.status(404).json({ msg: 'Event not found.' });
        }

        // ตรวจสอบว่าลงทะเบียนไปแล้วหรือยัง
        if (event.registered_players.some(player => player.toString() === userId)) {
            return res.status(400).json({ msg: 'You are already registered for this event.' });
        }

        // ตรวจสอบว่าเต็มหรือยัง
        if (event.registered_players.length >= event.max_players) {
             event.status = 'Full';
             await event.save();
             return res.status(400).json({ msg: 'Event is full! Sorry.' });
        }

        // เพิ่ม User ID เข้าไปในรายการ
        event.registered_players.push(userId);
        event.status = event.registered_players.length >= event.max_players ? 'Full' : 'Open';
        await event.save();

        res.json({ msg: 'Registration successful! See you on the field.', current_count: event.registered_players.length });
    } catch (err) {
        console.error(err.message); 
        res.status(500).send('Server Error during registration.');
    }
});


// --- 3. [DELETE] ยกเลิกการลงทะเบียน (ต้อง Login) ---
router.delete('/unregister/:eventId', auth, async (req, res) => {
    try {
        const eventId = req.params.eventId;
        const userId = req.user.id;

        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found.' });
        }

        // กรอง User ID ออกจากรายการ
        event.registered_players = event.registered_players.filter(
            (player) => player.toString() !== userId
        );
        
        event.status = 'Open'; // เมื่อมีคนยกเลิก สถานะจะถูกเปลี่ยนเป็น Open
        await event.save();

        res.json({ msg: 'Unregistered successfully.', current_count: event.registered_players.length });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error during unregistration.');
    }
});

module.exports = router;