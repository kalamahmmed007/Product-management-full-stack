import { body } from "express-validator";

export const updateUserValidator = [
    body("name").optional().notEmpty().withMessage("Name cannot be empty"),
    body("email").optional().isEmail().withMessage("Invalid email"),
    body("phone").optional().isMobilePhone().withMessage("Invalid phone")
];
