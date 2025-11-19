"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const db_1 = require("./config/db");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: process.env.ORGIN_ALLOWED
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use('/userApi', userRoutes_1.default);
const ServerStart = async () => {
    try {
        await (0, db_1.connectDB)();
        app.listen(process.env.PORT, () => console.log('Server Started'));
    }
    catch (error) {
        console.error('Failed to start server: ', error);
        process.exit(1);
    }
};
ServerStart();
