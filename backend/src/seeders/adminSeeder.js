import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

        const existingAdmin = await User.findOne({ email: "admin@shop.com" });
        if (existingAdmin) {
            console.log("Admin already exists");
            return process.exit();
        }

        const hashedPassword = await bcrypt.hash("admin1234", 10);

        const admin = new User({
            name: "Super Admin",
            email: "admin@shop.com",
            password: hashedPassword,
            role: "admin",
            isVerified: true
        });

        await admin.save();
        console.log("Default admin created!");
        process.exit();
    } catch (err) {
        console.error("Error creating admin:", err);
        process.exit(1);
    }
};

seedAdmin();
