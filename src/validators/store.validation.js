import { body, param } from 'express-validator';

export const validateStoreCreate = [
    body('name')
        .trim()
        .notEmpty().withMessage('Tên sản phẩm không được bỏ trống')
        .escape(),
    body('price')
        .notEmpty().withMessage('Giá không được bỏ trống')
        .isNumeric().withMessage('Giá phải là số')
        .isFloat({ min: 0 }).withMessage('Giá không được âm'),
    body('inventory')
        .notEmpty().withMessage('Tồn kho không được bỏ trống')
        .isNumeric().withMessage('Tồn kho phải là số')
        .isFloat({ min: 0 }).withMessage('Tồn kho không được âm'),
    body('image')
        .optional()
        .trim()
];

export const validateStoreUpdate = [
    param('id')
        .isMongoId().withMessage('ID sản phẩm không hợp lệ'),
    body('name')
        .optional()
        .trim()
        .notEmpty().withMessage('Tên sản phẩm không được bỏ trống')
        .escape(),
    body('price')
        .optional()
        .notEmpty().withMessage('Giá không được bỏ trống')
        .isNumeric().withMessage('Giá phải là số')
        .isFloat({ min: 0 }).withMessage('Giá không được âm'),
    body('inventory')
        .optional()
        .notEmpty().withMessage('Tồn kho không được bỏ trống')
        .isNumeric().withMessage('Tồn kho phải là số')
        .isFloat({ min: 0 }).withMessage('Tồn kho không được âm'),
    body('image')
        .optional()
        .trim()
];

export const validateStoreId = [
    param('id')
        .isMongoId().withMessage('ID sản phẩm không hợp lệ')
];
