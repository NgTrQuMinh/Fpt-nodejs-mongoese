import { validationResult } from 'express-validator';

export const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            Error: 400,
            message: 'Dữ liệu không hợp lệ',
            errors: errors.array()
        });
    }
    next();
};