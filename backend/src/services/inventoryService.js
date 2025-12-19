import Product from "../models/Product.js";

export const updateStock = async (productId, quantityChange) => {
    const product = await Product.findById(productId);
    if (!product) throw new Error("Product not found");

    product.stock += quantityChange;
    await product.save();
    return product;
};
