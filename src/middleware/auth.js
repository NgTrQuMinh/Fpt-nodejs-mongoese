import jwt from 'jsonwebtoken';                       // Xác thực token

export const verifyToken = (req, res, next) => {
    const { authorization } = req.headers         // Lấy header Authorization

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({
            Error: 401,
            message: 'Chưa đăng nhập'
        });
    }

    const token = authorization.split(' ')[1];  // Tách lấy phần token

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({ Error: 401, message: 'Token không hợp lệ hoặc đã hết hạn' });
    }
};

export const authorizeSelf = (req, res, next) => {
    // Chỉ cho phép thao tác trên chính người dùng đang đăng nhập (dựa vào :id trên URL)
    if (String(req.params.id) !== String(req.user._id)) {
        return res.status(403).json({
            Error: 403,
            message: 'Bạn không có quyền thao tác người dùng này'
        })
    }
    next();
};