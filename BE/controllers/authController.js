const UserModel = require('../models/UserModel');

exports.register = (req, res) => {
    const { name, email, password } = req.body;

    // mặc định role = student
    UserModel.create(name, email, password, 'student', (err, result) => {
        if (err) return res.status(500).json({ message: "❌ Đăng ký thất bại", error: err });
        res.json({ message: "✅ Đăng ký thành công", userId: result.insertId });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    UserModel.findByEmail(email, (err, results) => {
        if (err || results.length === 0) {
            return res.status(401).json({ message: "❌ Email không tồn tại" });
        }

        const user = results[0];
        if (user.password === password) {
            res.json({ message: "✅ Đăng nhập thành công", user });
        } else {
            res.status(401).json({ message: "❌ Sai mật khẩu" });
        }
    });
};
