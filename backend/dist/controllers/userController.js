"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getById = exports.createUser = exports.getAllUsers = void 0;
const userSchema_1 = require("../models/userSchema");
const getAllUsers = async (req, res) => {
    try {
        const users = await userSchema_1.User.find().sort({ createdAt: -1 });
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: "Failed to fetch users", error });
    }
};
exports.getAllUsers = getAllUsers;
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
const createUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        if (phone.length < 10 || phone.length > 10) {
            return res.status(400).json({ error: 'Invalid phone number' });
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email' });
        }
        const isUserExist = await userSchema_1.User.findOne({ email });
        if (isUserExist) {
            return res.status(409).json({ error: 'User already exists' });
        }
        const user = await userSchema_1.User.create({ name, email, phone });
        return res.status(201).json(user);
    }
    catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.createUser = createUser;
const getById = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await userSchema_1.User.findById(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    }
    catch (error) {
        console.error('Error fetching user by ID:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.getById = getById;
const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        if (phone.length < 10 || phone.length > 10) {
            return res.status(400).json({ error: 'Invalid phone number' });
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email' });
        }
        const updated = await userSchema_1.User.findByIdAndUpdate(id, { name, email, phone }, { new: true });
        if (!updated) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(updated);
    }
    catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await userSchema_1.User.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ success: true });
    }
    catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};
exports.deleteUser = deleteUser;
