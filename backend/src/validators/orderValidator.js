import { body } from "express-validator";

export const createOrderValidator = [
    body("items").isArray({ min: 1 }).withMessage("Order must have at least one item"),
    body("shippingAddress").notEmpty().withMessage("Shipping address is required"),
    body("paymentMethod").notEmpty().withMessage("Payment method is required")
];
