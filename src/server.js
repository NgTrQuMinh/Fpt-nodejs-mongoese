import "dotenv/config";
import app from "./app.js";
import connectDb from "./config/db.js";

const PORT = process.env.PORT || 3000;
const HOST_NAME = process.env.HOST_NAME || 'localhost';

const start = async () => {
    try {
        await connectDb();
        app.listen(PORT, HOST_NAME, () => {
            console.log(`Server online with ${PORT} - ${HOST_NAME}`);
        })
    } catch (error) {
        console.error(`Error Start Sever online!`, error);
    }
}

start();