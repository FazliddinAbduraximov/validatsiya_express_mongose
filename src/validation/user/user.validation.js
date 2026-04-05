import Joi from "joi";

export class UserValidator {
    createUserValidator(data) {
        const user = Joi.object({
            name: Joi.string().trim().min(2).max(50).required().messages({
                "string.base": "Name must be string",
                "string.empty": "Name is required",
                "string.min": "Name must be at least 2 characters",
                "string.max": "Name must be less than 50 characters"
            }),
            location: Joi.string().trim()
        })
        return user.validate(data, {abortEarly:false});
    }

    updateUserValidator(data) {
        const user = Joi.object({
            name: Joi.string().trim().min(2).max(50).optional().messages({
                "string.base": "Name must be string",
                "string.min": "Name must be at least 2 characters",
                "string.max": "Name must be less than 50 characters"
            }),
            location: Joi.string().trim()
        }).min(1)
        return user.validate(data, {abortEarly:false});
    }
}
