// server/middleware/auth.js

const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // 1. ดึง Token จาก Header
  // รูปแบบจะเป็น: 'Bearer <token>'
  const token = req.header('Authorization');

  // 2. ตรวจสอบว่ามี Token หรือไม่
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  // แยกแค่ Token ออกมา (ตัด 'Bearer ' ออก)
  const actualToken = token.replace('Bearer ', '');

  // 3. ยืนยัน Token
  try {
    // ถอดรหัส Token โดยใช้ Secret Key ที่อยู่ใน .env
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    
    // แนบ user payload (user.id) ไปกับ request object
    req.user = decoded.user;
    next(); // ไปยังฟังก์ชันถัดไป (Controller)
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};