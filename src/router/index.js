import express from "express";
import StoreRoutes from "./store.routes.js";
import UserRoutes from "./user.routes.js";

const Router = express.Router();

Router.get("/health", (req, res) => {
    return res.status(200).json({ Error: 0, message: "Server đang chạy" }); // 200 = OK
});

Router.use('/store', StoreRoutes);
Router.use('/users', UserRoutes);

// Bắt mọi URL không khớp route nào
Router.use((req, res) => {
    return res.status(404).json({ Error: 1, message: "Không tìm thấy đường dẫn" });
});

export default Router;