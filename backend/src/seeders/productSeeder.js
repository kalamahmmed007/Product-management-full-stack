import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

dotenv.config();

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const electronics = await Category.findOne({ slug: "electronics" });

        const products = [
            {
                name: "Wireless Headphones",
                slug: "wireless-headphones",
                price: 99.99,
                stock: 50,
                category: electronics._id,
                description: "High quality wireless headphones",
            },
            {
                name: "Smart Watch",
                slug: "smart-watch",
                price: 199.99,
                stock: 30,
                category: electronics._id,
                description: "Smart watch with multiple features",
            }
        ];

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Sample products seeded!");
        process.exit();
    } catch (err) {
        console.error("Error seeding products:", err);
        process.exit(1);
    }
};

seedProducts();
