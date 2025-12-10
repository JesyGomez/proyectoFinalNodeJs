import { Router } from 'express';
import { 
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} from '../controllers/product.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const router = Router();

// GET /api/products - Devuelve todos los productos
router.get('/', authMiddleware, getAllProducts); 

// GET /api/products/:id - Devuelve el producto con ID
router.get('/:id', authMiddleware, getProductById);

// POST /api/products/create - Crea un nuevo producto
router.post('/create', authMiddleware, createProduct);

// PUT /api/products/:id - Actualiza el producto
router.put('/:id', authMiddleware, updateProduct);

// DELETE /api/products/:id - Elimina el producto
router.delete('/:id', authMiddleware, deleteProduct);

export default router;