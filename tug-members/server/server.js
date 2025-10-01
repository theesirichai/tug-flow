// server/server.js - ฉบับสมบูรณ์

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // เพื่อโหลดไฟล์ .env
const path = require('path');

const app = express();

// 1. Middleware
app.use(cors());
app.use(express.json()); // Body parser

// 2. กำหนด Mongoose Strict Query (แก้ปัญหา Event ID 23 ตัว)
mongoose.set('strictQuery', false); 

// 3. กำหนดตัวแปร
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

// 4. Test Route
app.get('/', (req, res) => {
    res.send('Test Home: http://localhost:5000/');
});

// 5. นำเข้า Routes
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/event'); 

// 6. เชื่อมต่อ Routes เข้ากับ App (แก้ปัญหา TypeError)
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes); 


// 7. ส่วนการเชื่อมต่อ MongoDB Atlas และสั่งให้ Server เริ่มทำงาน
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('[Status: DB Connected] Server running on port 5000');
        app.listen(PORT, () => {
            // ไม่จำเป็นต้องแสดงข้อความนี้ ถ้าใช้ nodemon อยู่แล้ว
        });
    })
    .catch((err) => {
        console.error('MongoDB Connection Error:', err.message);
        // สามารถเพิ่ม process.exit(1); ในโปรเจกต์จริง
    });