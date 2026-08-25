require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Kết nối MongoDB Atlas và in log thành công
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('=== KẾT NỐI MONGODB ATLAS THÀNH CÔNG! ===');
  })
  .catch((err) => {
    console.error('Lỗi kết nối MongoDB:', err);
  });

app.get('/', (req, res) => {
  res.send('Backend Server đang chạy thành công!');
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại port ${PORT}`);
});