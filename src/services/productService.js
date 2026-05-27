import Product from '../models/productModel.js';

const addProduct = async(name, price) => {
    return await Product.create({ name, price});
}

const getAllProducts = async() => {
    return await Product.find({});
}

const getProductById = async(id) => {
    const product = await Product.findById(id);
    if (!product) throw new Error('Product not found');
    return product;
}


const updateProduct = async(id, updateData) => {
    const product = await Product.findByIdAndUpdate(id, updateData, {new: true, runValidators: true})
    if (!product) throw new Error('Product not found');
    return product;
}

const deleteProduct = async (id) => {
    const product = await Product.findByIdAndDelete(id);
    if (!product) throw new Error('Product not found');
    return { message: 'Product deleted successfully from database' };
}

export default { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct };