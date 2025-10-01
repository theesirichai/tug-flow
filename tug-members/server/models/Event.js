// server/models/Event.js

const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    date_time: {
        type: Date,
        required: true,
    },
    duration_hours: {
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
        trim: true,
    },
    max_players: {
        type: Number,
        default: 15, // ตั้งค่าจำนวนคนสูงสุดเริ่มต้น
    },
    // Array สำหรับเก็บ User ID ของคนที่ลงทะเบียนแล้ว
    registered_players: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // อ้างอิงถึง Model 'User'
    }],
    status: {
        type: String,
        enum: ['Open', 'Full', 'Cancelled'],
        default: 'Open',
    },
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);