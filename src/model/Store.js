import mongoose from "mongoose";

const StoreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    image: {
        type: String
    },
    inventory: {
        type: Number,
        required: true,
        min: 0
    }
}, { timestamps: true });

const Store = mongoose.model('Store', StoreSchema);

export default Store;