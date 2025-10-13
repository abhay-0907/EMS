import mongoose from "mongoose";
import 'dotenv/config'
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected", connect.connection.host);
    } catch (error) {
        console.log(error);
    }
};  

export default connectDB