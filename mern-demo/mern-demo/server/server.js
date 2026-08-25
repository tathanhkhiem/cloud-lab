const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Kết nối MongoDB Atlas thành công!"))
  .catch(err => console.error("Lỗi kết nối MongoDB:", err));

app.get('/api/hello', (req, res) => {
  res.json({ message: "Backend đang hoạt động thành công!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
