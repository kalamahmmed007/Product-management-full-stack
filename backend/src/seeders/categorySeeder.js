import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "../models/Category.js";

dotenv.config();

const categories = [
    { name: "Electronics", slug: "electronics" },
    { name: "Fashion", slug: "fashion" },
    { name: "Home & Kitchen", slug: "home-kitchen" },
    { name: "Books", slug: "books" },
    { name: "Toys & Games", slug: "toys-games" }
];

const seedCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Category.deleteMany({});
        await Category.insertMany(categories);
        console.log("Categories seeded!");
        process.exit();
    } catch (err) {
        console.error("Error seeding categories:", err);
        process.exit(1);
    }
};

seedCategories();
