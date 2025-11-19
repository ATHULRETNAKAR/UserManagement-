import { getAllUsers, createUser, getById, updateUser, deleteUser } from '../controllers/userController';
import express from 'express';
const router = express.Router();

router.get('/users', getAllUsers);
router.post('/users', createUser);
router.get('/users/:id', getById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser)

export default router;