import Product from "../models/Product.js";

export const searchProducts = async (query) => {
    return await Product.find({
        $text: { $search: query }
    });
};
