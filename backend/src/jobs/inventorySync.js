import Product from "../models/Product.js";

export const syncInventory = async () => {
    try {
        const products = await Product.find();
        products.forEach(async (p) => {
            // Example: reset stock from external system
            p.stock = 100;
            await p.save();
        });
        console.log("Inventory synced successfully");
    } catch (err) {
        console.error("Inventory sync failed", err);
    }
};
