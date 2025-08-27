import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { getUsuarios, updateRol } from '../controllers/usuariosController.js';
const router = express.Router();

router.get('/', verifyToken, isAdmin, getUsuarios);
router.put('/:id/rol', verifyToken, isAdmin, updateRol);

export default router;
