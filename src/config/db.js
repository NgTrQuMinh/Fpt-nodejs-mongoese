import "dotenv/config";
import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.URI);
        console.log(`Connect with Mongoese OK!`);
        return conn;
    } catch (error) {
        console.error('Error with Connect Mongoese', error);
    }
}

export default connectDb;