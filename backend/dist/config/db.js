"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const dbUri = process.env.MONGO_URI;
const connectDB = async () => {
    try {
        if (!dbUri) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }
        await mongoose_1.default.connect(dbUri);
        console.log('Database connected successfully');
        ;
    }
    catch (error) {
        console.error('Database connection failed:', error);
        return;
    }
};
exports.connectDB = connectDB;
