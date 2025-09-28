const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // mật khẩu MySQL (nếu có thì điền vào)
    database: 'english_app'
});

db.connect((err) => {
    if (err) {
        console.error("❌ Lỗi kết nối MySQL:", err);
    } else {
        console.log("✅ Đã kết nối MySQL thành công!");
    }
});

module.exports = db;
