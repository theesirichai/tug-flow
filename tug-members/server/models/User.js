// server/models/User.js

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true, // ห้ามชื่อซ้ำ
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['member', 'admin'], // มีสองสถานะ: สมาชิกปกติ หรือ ผู้ดูแล
        default: 'member',
    },
    // เราไม่จำเป็นต้องเก็บ 'รหัสลับ' ในฐานข้อมูล เพราะมันใช้แค่ตอนสมัครเท่านั้น
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);