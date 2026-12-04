import "dotenv/config";
import mongoose from "mongoose";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/User.js";

const SALT_ROUNDS = 10;

export const getAllUser = async () => {
    try {
        return await User.find({}).select('-__v -password').lean().exec();
    } catch (error) {
        console.error(`Error: Get All User:`, error);
        throw error;
    }
};

export const getUserById = async (id) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        return await User.findById(id).select('-__v -password');
    } catch (error) {
        console.error(`Error: Get User By Id:`, error);
        throw error;
    }
};

export const getUserByEmail = async (email) => {
    try {
        return await User.findOne({ email: email.toLowerCase().trim() })
            .select('-__v')
            .lean()
            .exec();
    } catch (error) {
        console.error(`Error: Get User By Email:`, error);
        throw error;
    }
};

export const register = async (data) => {
    try {
        const { email, password } = data;

        const existed = await getUserByEmail(email);
        if (existed) return null;

        const hashPassword = await bcryptjs.hash(password, SALT_ROUNDS);

        const user = await User.create({
            email: email.toLowerCase().trim(),
            password: hashPassword
        });

        return { _id: user._id, email: user.email };
    } catch (error) {
        if (error.code === 11000) return null; 
        console.error(`Error: Register:`, error);
        throw error;
    }
};

export const login = async (data) => {
    try {
        const { email, password } = data;

        const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password').lean();

        if (!user) return null;

        const isMatch = await bcryptjs.compare(password, user.password);
        if (!isMatch) return null;

        const PAYLOAD = { _id: user._id, email: user.email };

        const token = jwt.sign(PAYLOAD, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d'
        });

        return { token, user: { _id: user._id, email: user.email } };
    } catch (error) {
        console.error(`Error: Login:`, error);
        throw error;
    }
};

export const changePassword = async (id, data) => {
    try {
        const { password, newPassword } = data; // Mật khẩu cũ và mới

        const user = await User.findById(id).select('+password');
        if (!user) return null;

        const isMatch = await bcryptjs.compare(password, user.password);
        if (!isMatch) return null;

        // Băm mật khẩu mới rồi lưu
        user.password = await bcryptjs.hash(newPassword, SALT_ROUNDS);
        await user.save();
        return true;
    } catch (error) {
        console.error(`Error: Change Password:`, error);
        throw error;
    }
};

export const deleteUser = async (id) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(id)) return null;
        return await User.findByIdAndDelete(id).select('-__v -password').lean().exec();
    } catch (error) {
        console.error(`Error: Delete User:`, error);
        throw error;
    }
};