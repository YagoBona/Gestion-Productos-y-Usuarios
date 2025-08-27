import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import { getProductos, createProducto, updateProducto, deleteProducto } from '../controllers/productosController.js';
const router = express.Router();

router.get('/', verifyToken, getProductos);
router.post('/', verifyToken, isAdmin, createProducto);
router.put('/:id', verifyToken, isAdmin, updateProducto);
router.delete('/:id', verifyToken, isAdmin, deleteProducto);

export default router;
