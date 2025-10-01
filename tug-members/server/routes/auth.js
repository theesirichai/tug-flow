// server/routes/auth.js

const express = require('express');
const router = express.Router();
const User = require('../models/User'); // นำเข้า User Model
const bcrypt = require('bcryptjs'); // สำหรับเข้ารหัส
const jwt = require('jsonwebtoken'); // สำหรับ Login

// SECRET_CODE และ JWT_SECRET มาจากไฟล์ .env
const SECRET_CODE = process.env.SECRET_CODE;
const JWT_SECRET = process.env.JWT_SECRET;

// --- 1. ระบบสมัครสมาชิก (REGISTER) ---
router.post('/register', async (req, res) => {
    const { username, password, secret_code } = req.body;

    // 1.1 ตรวจสอบรหัสลับที่ต้องใส่
    if (secret_code !== SECRET_CODE) {
        return res.status(401).json({ success: false, message: 'Unauthorized. Invalid Secret Code.' });
    }

    try {
        // 1.2 ตรวจสอบว่าชื่อผู้ใช้ซ้ำหรือไม่
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ success: false, message: 'Username already exists. Choose a new callsign.' });
        }

        // 1.3 สร้างและเข้ารหัสรหัสผ่าน
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 1.4 บันทึกผู้ใช้ใหม่ลงในฐานข้อมูล
        user = new User({
            username,
            password: hashedPassword,
            // role จะเป็น 'member' ตามค่า Default ที่ตั้งไว้ใน Schema
        });

        await user.save();
        res.status(201).json({ success: true, message: 'Registration Successful. Welcome to the Underground!' });

    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error during registration.');
    }
});


// --- 2. ระบบเข้าสู่ระบบ (LOGIN) ---
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // 2.1 ตรวจสอบว่ามีผู้ใช้นี้ไหม
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid Credentials. User not found.' });
        }

        // 2.2 ตรวจสอบรหัสผ่านที่ใส่เข้ามา
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: 'Invalid Credentials. Wrong password.' });
        }

        // 2.3 สร้างบัตรผ่าน (JWT Token)
        const payload = {
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
            }
        };

        jwt.sign(
            payload,
            JWT_SECRET,
            { expiresIn: '1h' }, // โทเค็นหมดอายุใน 1 ชั่วโมง
            (err, token) => {
                if (err) throw err;
                res.json({ success: true, message: 'Access Granted.', token });
            }
        );

    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error during login.');
    }
});

module.exports = router;