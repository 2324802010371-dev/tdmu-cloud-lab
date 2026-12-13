
require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./db');

const PORT = process.env.PORT || 3000;

// Khởi động API trước, không phụ thuộc MongoDB
app.listen(PORT, () => {
  console.log(`API đang chạy tại cổng ${PORT}`);

  // Kết nối MongoDB ở chế độ nền
  connectDB(process.env.MONGODB_URI)
    .catch((err) => {
      console.error(
        'Không kết nối được cơ sở dữ liệu:',
        err.message
      );
    });
});
