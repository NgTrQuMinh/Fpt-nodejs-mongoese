import express from "express";
import * as UserControllers from "../controller/UserController.js";
import { verifyToken, authorizeSelf } from "../middleware/auth.js";
import { validateRegister, validateLogin, validateChangePassword, validateUserId } from "../validators/user.validation.js";
import { handleValidationErrors } from "../middleware/handleValidationErrors.js";

const router = express.Router();

// ----- Công khai -----
router.post("/register", validateRegister, handleValidationErrors, UserControllers.register);
router.post("/login", validateLogin, handleValidationErrors, UserControllers.login);

// ----- Cần đăng nhập (có token là được) -----
router.put("/change-password", verifyToken, validateChangePassword, handleValidationErrors, UserControllers.changePassword);

router.get("/", verifyToken, UserControllers.getAllUser);
router.get("/:id", verifyToken, validateUserId, handleValidationErrors, UserControllers.getUserById);
router.post("/by-email", verifyToken, UserControllers.getUserByEmail);
router.delete("/:id", verifyToken, validateUserId, handleValidationErrors, authorizeSelf, UserControllers.deleteUser);

export default router;
