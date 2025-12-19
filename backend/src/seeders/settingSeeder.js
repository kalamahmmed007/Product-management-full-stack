import mongoose from "mongoose";
import dotenv from "dotenv";
import Setting from "../models/Setting.js";

dotenv.config();

const defaultSettings = [
    { key: "site_name", value: "My E-commerce Store" },
    { key: "currency", value: "USD" },
    { key: "tax_rate", value: "10" },
    { key: "shipping_fee", value: "5" },
];

const seedSettings = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Setting.deleteMany({});
        await Setting.insertMany(defaultSettings);
        console.log("Default settings seeded!");
        process.exit();
    } catch (err) {
        console.error("Error seeding settings:", err);
        process.exit(1);
    }
};

seedSettings();
