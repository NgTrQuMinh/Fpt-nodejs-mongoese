import express from "express";
import * as StoreController from "../controller/StoreController.js";

import { validateStoreCreate, validateStoreUpdate, validateStoreId } from "../validators/store.validation.js";
import { handleValidationErrors } from "../middleware/handleValidationErrors.js";

// const handleValidationErrors = (req, res, next) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//         return res.status(400).json({
//             Error: 400,
//             message: 'Dữ liệu không hợp lệ',
//             errors: errors.array()
//         });
//     }
//     next();
// };

const StoreRoutes = express.Router();

// 1. Các validator (body(), param()) chạy, kiểm tra dữ liệu và ghi lỗi vào req (express-validator lưu bên trong request object).
// 2. validationResult(req) đọc lấy những lỗi đã lưu trong req, trả về một đối tượng kết quả.
// 3. handleValidationErrors gọi validationResult(req), rồi dùng .isEmpty() để kiểm tra:
// - Có lỗi → trả 400 kèm .array() (danh sách lỗi chi tiết).
// - Không lỗi → gọi next() đi tiếp controller.

StoreRoutes.get('/', StoreController.getAllStore);
StoreRoutes.get('/:id', validateStoreId, handleValidationErrors, StoreController.getStoreById);
StoreRoutes.post('/', validateStoreCreate, handleValidationErrors, StoreController.createStore);
StoreRoutes.put('/:id', validateStoreUpdate, handleValidationErrors, StoreController.updateStore);
StoreRoutes.delete('/:id', validateStoreId, handleValidationErrors, StoreController.deleteStore);

export default StoreRoutes;
