import { useState, useEffect } from 'react';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    email: ''
  });

  // URL Backend API 
  const API_URL = 'http://localhost:5000/api/students';

  // CÂU 47: Gọi API lấy danh sách sinh viên (GET)
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Lỗi khi tải danh sách:', error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // CÂU 48: Cập nhật dữ liệu Form vào State
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // CÂU 49: Gửi dữ liệu từ React sang API (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Thêm sinh viên thành công!');
        setFormData({ studentId: '', name: '', email: '' });
        fetchStudents();
      } else {
        const errData = await response.json();
        alert('Lỗi: ' + errData.message);
      }
    } catch (error) {
      console.error('Lỗi gửi dữ liệu:', error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Quản Lý Sinh Viên</h2>

      {/* CÂU 48 & 49: Form nhập dữ liệu */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>Mã SV: </label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Họ tên: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Thêm Sinh Viên</button>
      </form>

      <hr />

      {/* CÂU 47: Bảng hiển thị danh sách */}
      <h3>Danh Sách Sinh Viên</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>MSSV</th>
            <th>Họ và Tên</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((std) => (
            <tr key={std._id || std.studentId}>
              <td>{std.studentId}</td>
              <td>{std.name}</td>
              <td>{std.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;