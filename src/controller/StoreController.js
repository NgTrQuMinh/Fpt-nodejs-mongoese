import * as StoreServices from "../services/StoreServices.js";

export const getAllStore = async (req, res) => {
    try {
        const result = await StoreServices.getAllStore();
        if (!result) {
            return res.status(500).json({
                Error: 1,
                message: 'Lỗi khi lấy danh sách sản phẩm'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Lấy danh sách sản phẩm thành công',
            data: {
                stores: result.stores,
                totalInventory: result.totalInventory,
                lowStockProducts: result.lowStockProducts
            }
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: 'Lỗi server khi lấy danh sách sản phẩm'
        });
    }
};

export const getStoreById = async (req, res) => {
    try {
        const result = await StoreServices.getStoreById(req.params.id);
        if (!result) {
            return res.status(404).json({
                Error: 404,
                message: 'Không tìm thấy sản phẩm'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Lấy chi tiết sản phẩm thành công',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: 'Lỗi server khi lấy chi tiết sản phẩm'
        });
    }
};

export const createStore = async (req, res) => {
    try {
        const result = await StoreServices.createStore(req.body);
        if (!result) {
            return res.status(500).json({
                Error: 1,
                message: 'Lỗi khi tạo sản phẩm'
            });
        }
        return res.status(201).json({
            Error: 0,
            message: 'Tạo sản phẩm thành công',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: 'Lỗi server khi tạo sản phẩm'
        });
    }
};

export const updateStore = async (req, res) => {
    try {
        const result = await StoreServices.updateStore(req.params.id, req.body);
        if (!result) {
            return res.status(404).json({
                Error: 404,
                message: 'Không tìm thấy sản phẩm để cập nhật'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Cập nhật sản phẩm thành công',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: 'Lỗi server khi cập nhật sản phẩm'
        });
    }
};

export const deleteStore = async (req, res) => {
    try {
        const result = await StoreServices.deleteStore(req.params.id);
        if (!result) {
            return res.status(404).json({
                Error: 404,
                message: 'Không tìm thấy sản phẩm để xoá'
            });
        }
        return res.status(200).json({
            Error: 0,
            message: 'Xoá sản phẩm thành công',
            data: result
        });
    } catch (error) {
        return res.status(500).json({
            Error: 500,
            message: 'Lỗi server khi xoá sản phẩm'
        });
    }
};
