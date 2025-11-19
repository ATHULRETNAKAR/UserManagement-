import { Request, Response } from "express";
import { User } from "../models/userSchema";

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch users", error });
    }
};

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        if (phone.length < 10 || phone.length > 10) {
            return res.status(400).json({ error: 'Invalid phone number' })
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email' });
        }
        const isUserExist = await User.findOne({ email });
        if (isUserExist) {
            return res.status(409).json({ error: 'User already exists' });
        }
        const user = await User.create({ name, email, phone });
        return res.status(201).json(user);
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user)
    } catch (error) {
        console.error('Error fetching user by ID:', error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const { name, email, phone } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ error: 'Missing required fields' });
        }
        if (phone.length < 10 || phone.length > 10) {
            return res.status(400).json({ error: 'Invalid phone number' })
        }
        if (!isValidEmail(email)) {
            return res.status(400).json({ error: 'Invalid email' });
        }
        const updated = await User.findByIdAndUpdate(id, { name, email, phone }, { new: true });
        if (!updated) {
            return res.status(404).json({ error: 'User not found' })
        }
        res.json(updated)
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const deleted = await User.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: "Internal server error" });
    }
}