import ProductService from '../services/product.service.js';

const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// GET /api/products
const getAllProducts = asyncHandler(async (req, res) => {
    const products = await ProductService.getAllProducts();
    res.status(200).json({ success: true, data: products });
});

// GET /api/products/:id
const getProductById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const product = await ProductService.getProductById(id);
    // El servicio ya maneja el 404, si llega aquí es éxito
    res.status(200).json({ success: true, data: product });
});

// POST /api/products/create
const createProduct = asyncHandler(async (req, res) => {
    const newProduct = await ProductService.createNewProduct(req.body);
    // Estado 201 (Created) para la creación exitosa
    res.status(201).json({ success: true, data: newProduct, message: "Producto creado exitosamente." });
});

// PUT (o PATCH) /api/products/:id
const updateProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updatedProduct = await ProductService.updateProduct(id, req.body);
    res.status(200).json({ success: true, data: updatedProduct, message: "Producto actualizado exitosamente." });
});

// DELETE /api/products/:id
const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await ProductService.deleteProduct(id);
    res.status(200).json({ success: true, message: `Producto con ID ${id} eliminado.` });
});


export {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};