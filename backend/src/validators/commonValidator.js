import { param, query } from "express-validator";

export const idParamValidator = (paramName = "id") => [
    param(paramName).isMongoId().withMessage(`${paramName} must be a valid ID`)
];

export const paginationValidator = [
    query("page").optional().isInt({ min: 1 }).withMessage("Page must be a number >= 1"),
    query("limit").optional().isInt({ min: 1 }).withMessage("Limit must be a number >= 1")
];
