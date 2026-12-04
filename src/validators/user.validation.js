import { body, param } from 'express-validator';

const emailRule = body('email')
    .trim()
    .notEmpty().withMessage('Email không được bỏ trống')
    .isEmail().withMessage('Email không hợp lệ')
    .normalizeEmail();

export const validateRegister = [
    emailRule,
    body('password')
        .notEmpty().withMessage('Mật khẩu không được bỏ trống')
        .isLength({ min: 6 }).withMessage('Mật khẩu phải có ít nhất 6 ký tự')
];

export const validateLogin = [
    emailRule,
    body('password')
        .notEmpty().withMessage('Mật khẩu không được bỏ trống')
];

export const validateChangePassword = [
    body('password')
        .notEmpty().withMessage('Mật khẩu cũ không được bỏ trống'),
    body('newPassword')
        .notEmpty().withMessage('Mật khẩu mới không được bỏ trống')
        .isLength({ min: 6 }).withMessage('Mật khẩu mới phải có ít nhất 6 ký tự')
];

export const validateUserId = [
    param('id')
        .isMongoId().withMessage('ID người dùng không hợp lệ')
];
