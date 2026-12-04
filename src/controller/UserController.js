import * as UserServices from "../services/UserServices.js";

export const getAllUser = async (req, res) => {
    try {
        const result = await UserServices.getAllUser();
        return res.status(200).json({
            Error: 0,
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const getUserById = async (req, res) => {
    try {
        const result = await UserServices.getUserById(req.params.id);
        if (!result) {
            return res.status(404).json({
                Error: 1,
                message: 'Không tìm thấy User'
            });
        }
        return res.status(200).json({
            Error: 0,
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const getUserByEmail = async (req, res) => {
    try {
        const result = await UserServices.getUserByEmail(req.body.email);
        if (!result) {
            return res.status(404).json({
                Error: 1,
                message: 'Không tìm thấy User'
            });
        }
        const { password, ...safeUser } = result;
        return res.status(200).json({
            Error: 0,
            data: safeUser
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const register = async (req, res) => {
    try {
        const result = await UserServices.register(req.body);
        if (!result) {
            return res.status(409).json({
                Error: 1,
                message: 'Email đã được sử dụng'
            });
        }
        return res.status(201).json({
            Error: 0,
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const login = async (req, res) => {
    try {
        const result = await UserServices.login(req.body);
        if (!result) {
            return res.status(401).json({
                Error: 1,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }
        return res.status(200).json({
            Error: 0,
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const changePassword = async (req, res) => {
    try {
        const result = await UserServices.changePassword(req.user._id, req.body);
        if (!result) {
            return res.status(400).json({
                Error: 1,
                message: 'Mật khẩu cũ không đúng'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Đổi mật khẩu thành công'
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const result = await UserServices.deleteUser(req.params.id);
        if (!result) {
            return res.status(404).json({
                Error: 1,
                message: 'Không tìm thấy User'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Xóa User thành công'
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: error.message
        });
    }
}