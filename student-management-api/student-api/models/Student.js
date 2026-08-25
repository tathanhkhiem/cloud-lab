const mongoose = require('mongoose');

// Định nghĩa Schema cho Sinh viên
const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: [true, 'Mã sinh viên không được để trống'],
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Tên sinh viên không được để trống'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email không được để trống'],
      trim: true,
      lowercase: true
    }
  },
  {
    timestamps: true
  }
);

// Khởi tạo Model từ Schema
const Student = mongoose.model('Student', studentSchema);

// Export Model để sử dụng ở các file khác
module.exports = Student;