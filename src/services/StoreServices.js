import mongoose from "mongoose";
import Store from "../model/Store.js";

export const getAllStore = async () => {
    try {
        const stores = await Store.find({}).lean().exec();
        const totalInventory = stores.reduce((sum, item) => sum + (item.inventory || 0), 0);
        const lowStockProducts = stores.filter(item => (item.inventory || 0) <= 5);
        return {
            stores,
            totalInventory,
            lowStockProducts
        };
    } catch (error) {
        console.error("Error Get All Store:", error);
        throw error;
    }
};

export const getStoreById = async (id) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }
        return await Store.findById(id).lean().exec();
    } catch (error) {
        console.error("Error Get By Id Store:", error);
        throw error;
    }
};

export const createStore = async (data) => {
    try {
        const { name, price, image, inventory } = data;
        return await Store.create({ name, price, image, inventory });
    } catch (error) {
        console.error("Error Create Store:", error);
        throw error;
    }
};

export const updateStore = async (id, data) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }
        const { name, price, image, inventory } = data;
        return await Store.findByIdAndUpdate(
            id,
            { $set: { name, price, image, inventory } },
            { returnDocument: 'after', runValidators: true } // new:true -> returnDocument: 'after'(Mongoose 9+)
        ).lean().exec();
    } catch (error) {
        console.error("Error Update Store:", error);
        throw error;
    }
};

export const deleteStore = async (id) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }
        return await Store.findByIdAndDelete(id).lean().exec();
    } catch (error) {
        console.error("Error Delete Store:", error);
        throw error;
    }
};
