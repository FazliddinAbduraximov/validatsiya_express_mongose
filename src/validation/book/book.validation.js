import Joi from "joi";

export class BookValidation {

    createBookvalidation(data) {
        const book = Joi.object({
            title: Joi.string().trim().min(2).max(100).lowercase().pattern(/^[a-z0-9\s]+$/).required().messages({
                "string.base": "Title must be a string",
                "string.empty": "Title is required",
                "string.min": "Title must be at least 2 characters",
                "string.max": "Title must be less than 100 characters",
                "string.pattern.base": "Title can only contain lowercase letters, numbers and spaces",
                "any.required": "Title is required"
            }),

            author_id: Joi.string().required().messages({
                "string.base": "Author ID must be a string",
                "any.required": "Author ID is required"
            }),

            genre: Joi.string().trim().optional(),

            price: Joi.number().min(0).required().messages({
                "number.base": "Price must be a number",
                "number.min": "Price cannot be negative",
                "any.required": "Price is required"
            }),

            sold: Joi.number().min(0).optional(),

            stock: Joi.number().min(0).optional()
        });

        return book.validate(data, { abortEarly: false });
    }

    updateBookvalidation(data) {
        const book = Joi.object({
            title: Joi.string().trim().min(2).max(100).lowercase().pattern(/^[a-z0-9\s]+$/).messages({
                "string.base": "Title must be a string",
                "string.min": "Title must be at least 2 characters",
                "string.max": "Title must be less than 100 characters",
                "string.pattern.base": "Title can only contain lowercase letters, numbers and spaces"
            }),

            author_id: Joi.string().messages({
                "string.base": "Author ID must be a string"
            }),

            genre: Joi.string().trim(),

            price: Joi.number().min(0).messages({
                "number.base": "Price must be a number",
                "number.min": "Price cannot be negative"
            }),

            sold: Joi.number().min(0).messages({
                "number.base": "Sold must be a number",
                "number.min": "Sold cannot be negative"
            }),

            stock: Joi.number().min(0).messages({
                "number.base": "Stock must be a number",
                "number.min": "Stock cannot be negative"
            })
        }).min(1);

        return book.validate(data, { abortEarly: false });
    }
}