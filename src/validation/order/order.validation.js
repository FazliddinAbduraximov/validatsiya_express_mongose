import Joi from "joi";

export class OrderValidation {

    createOrdervalidation(data) {
        const order = Joi.object({
            user_id: Joi.string().required().messages({
                "string.base": "User ID must be a string",
                "any.required": "User ID is required"
            }),
            book_id: Joi.string().required().messages({
                "string.base": "Book ID must be a string",
                "any.required": "Book ID is required"
            }),
            quantity: Joi.number().min(1).required().messages({
                "number.base": "Quantity must be a number",
                "number.min": "Quantity must be at least 1",
                "any.required": "Quantity is required"
            }),
            total_price: Joi.number().optional()
        });

        return order.validate(data, { abortEarly: false });
    }

    updateOrdervalidation(data) {
        const order = Joi.object({
            user_id: Joi.string().messages({
                "string.base": "User ID must be a string"
            }),
            book_id: Joi.string().messages({
                "string.base": "Book ID must be a string"
            }),
            quantity: Joi.number().min(1).messages({
                "number.base": "Quantity must be a number",
                "number.min": "Quantity must be at least 1"
            }),
            total_price: Joi.number()
        }).min(1);

        return order.validate(data, { abortEarly: false });
    }
}