import ProductModel from '../models/product.model.js';

class ProductService {
  async getAllProducts() {
    const products = await ProductModel.findAll();
    return products;
  }

  async getProductById(id) {
    const product = await ProductModel.findById(id);
    if (!product) {
      const error = new Error(`Producto con ID ${id} no encontrado.`);
      error.statusCode = 404;
      throw error;
    }
    return product;
  }

  async createNewProduct(productData) {
    if (!productData.name || !productData.price) {
      const error = new Error('El nombre y el precio son obligatorios.');
      error.statusCode = 400;
      throw error;
    }

    const newProduct = await ProductModel.create(productData);
    return newProduct;
  }

  async updateProduct(id, updateData) {
    delete updateData.id;

    const updatedProduct = await ProductModel.update(id, updateData);
    return updatedProduct;
  }
  async deleteProduct(id) {
    const result = await ProductModel.delete(id);
    return result;
  }
}

export default new ProductService();
