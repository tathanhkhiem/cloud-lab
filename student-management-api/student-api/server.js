const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/Student');

const app = express();

// Middleware hỗ trợ đọc dữ liệu JSON gửi lên từ req.body
app.use(express.json());

// Kết nối CSDL MongoDB Atlas
const MONGO_URI = 'mongodb+srv://s239718_db_user:zf789378@cluster0.3zlqqaf.mongodb.net/student_db?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Kết nối MongoDB Atlas thành công!'))
  .catch((err) => console.error('Lỗi kết nối MongoDB:', err));

// CÂU 36: GET /api/students - Lấy danh sách sinh viên
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy danh sách sinh viên', error: error.message });
  }
});

// CÂU 37: POST /api/students - Thêm sinh viên mới
app.post('/api/students', async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: 'Không thể thêm sinh viên', error: error.message });
  }
});

// CÂU 38: PUT /api/students/:id - Cập nhật sinh viên theo ID
app.put('/api/students/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Không tìm thấy sinh viên để cập nhật' });
    }

    res.status(200).json(updatedStudent);
  } catch (error) {
    res.status(400).json({ message: 'Cập nhật thất bại', error: error.message });
  }
});

// CÂU 39: DELETE /api/students/:id - Xóa sinh viên theo ID
app.delete('/api/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Không tìm thấy sinh viên để xóa' });
    }

    res.status(200).json({ message: 'Xóa sinh viên thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Xóa thất bại', error: error.message });
  }
});

// Chạy server ở cổng 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});