import mongoose from "mongoose";
import { mongodb_url } from '../config.js'

const connectMongoDB = async () => {
    try {
        const connection = await mongoose.connect(mongodb_url, {})
        console.log(`MongoDB Connected: ${connection.connection.host}`);

    } catch (error) {
         console.error(`MongoDB connection error: ${error.message}`);
         process.exit(1)
    }
}

export { connectMongoDB }