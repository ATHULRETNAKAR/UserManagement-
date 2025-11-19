import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const dbUri = process.env.MONGO_URI;
export const connectDB = async () => {
    try {
        if (!dbUri) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }
        await mongoose.connect(dbUri);
        console.log('Database connected successfully');;
    } catch (error) {
        console.error('Database connection failed:', error);
        return;
    }
}

