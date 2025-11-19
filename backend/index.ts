import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import { connectDB } from './config/db';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(cors({
    origin: process.env.ORGIN_ALLOWED
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use('/userApi', userRoutes);
const ServerStart = async () => {
    try {
        await connectDB();
        app.listen(process.env.PORT, () => console.log('Server Started'));
    } catch (error) {
        console.error('Failed to start server: ', error);
        process.exit(1);
    }
}
ServerStart();
