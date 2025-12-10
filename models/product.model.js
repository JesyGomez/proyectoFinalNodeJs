import { db } from '../config/firebase.config.js';

const getProductsCollectionRef = () => db.collection('products');

class ProductModel {
  async findAll() {
    const productSnapshot = await getProductsCollectionRef().get();

    const productList = [];
    productSnapshot.forEach((doc) => {
      productList.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return productList;
  }
  async findById(id) {
    const productSnapshot = await getProductsCollectionRef().doc(id).get();

    if (!productSnapshot.exists) {
      return null;
    }

    return { id: productSnapshot.id, ...productSnapshot.data() };
  }

  async create(newProductData) {
    const docRef = await getProductsCollectionRef().add(newProductData);
    return { id: docRef.id, ...newProductData };
  }
  async update(id, updateData) {
    const productDocRef = getProductsCollectionRef().doc(id);
    await productDocRef.update(updateData);
    return { id, ...updateData };
  }

  async delete(id) {
    await getProductsCollectionRef().doc(id).delete();
    return { id, message: 'Producto eliminado con éxito.' };
  }
}

export default new ProductModel();
