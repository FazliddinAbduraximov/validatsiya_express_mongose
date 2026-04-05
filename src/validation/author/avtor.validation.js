import Joi from "joi";

export class AuthorValidation {
    constructor(){
        this.passwordPatern=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        this.telPatern = /^(\+998|998)(33|50|55|71|78|88|90|91|93|94|95|97|98|99)\d{7}$/;
    }
    createAuthorValidation(data) {
        const author = Joi.object({
            name: Joi.string()
                .min(2)
                .max(50)
                .trim()
                .lowercase()
                .pattern(/^[a-z\s]+$/)
                .required()
                .messages({
                    "string.base": "Ism matn bo'lishi kerak",
                    "string.empty": "Ism bo'sh bo'lmasligi kerak",
                    "string.min": "Ism kamida {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.max": "Ism ko'pi bilan {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.pattern.base": "Ismda faqat harflar va bo'shliq bo'lishi mumkin",
                    "any.required": "Ism majburiy maydon",
                }),
            country: Joi.string().trim().optional().messages({ "string.base": "Mamlakat matn bo'lishi kerak" }),
            age: Joi.number().min(18).max(150).optional().messages({
                "number.base": "Yosh raqam bo'lishi kerak",
                "number.min": "Yosh 0 dan kichik bo'lmasligi kerak",
                "number.max": "Yosh 150 dan katta bo'lmasligi kerak",
            }),
            phoneNumber: Joi.string()
                .trim()
                .pattern(this.telPatern)
                .required()
                .messages({
                    "string.base": "Telefon raqam matn bo'lishi kerak",
                    "string.pattern.base": "Telefon raqam +998XXXXXXXXX formatida bo'lishi kerak",
                }),
            email: Joi.string()
                .email()
                .trim()
                .lowercase()
                .optional()
                .messages({
                    "string.base": "Email matn bo'lishi kerak",
                    "string.email": "Email noto'g'ri formatda",
                }),
            password: Joi.string()
                .min(8)
                .max(32)
                .pattern(this.passwordPatern)
                .optional()
                .messages({
                    "string.base": "Parol matn bo'lishi kerak",
                    "string.min": "Parol kamida {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.max": "Parol ko'pi bilan {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.pattern.base": "Parol kamida 1 ta katta harf, 1 ta kichik harf, 1 ta raqam va 1 ta belgi bo'lishi kerak (@$!%*?&)",
                }),
            gender: Joi.string()
                .trim()
                .valid('male', 'female')
                .required()
                .messages({
                    'string.base': 'Gender matn bo\'lishi kerak',
                    'any.only': 'Gender faqat male yoki female bo\'lishi kerak',
                    'any.required': 'Gender majburiy maydon',
                }),
        })
        return author.validate(data);
    }

    updateAuthorValidation(data) {
        const author = Joi.object({
            name: Joi.string()
                .min(2)
                .max(50)
                .trim()
                .lowercase()
                .pattern(/^[a-z\s]+$/)
                .optional()
                .messages({
                    "string.base": "Ism matn bo'lishi kerak",
                    "string.empty": "Ism bo'sh bo'lmasligi kerak",
                    "string.min": "Ism kamida {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.max": "Ism ko'pi bilan {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.pattern.base": "Ismda faqat harflar va bo'shliq bo'lishi mumkin",
                    "any.required": "Ism majburiy maydon",
                }),
            country: Joi.string().trim().optional().messages({ "string.base": "Mamlakat matn bo'lishi kerak" }),
            age: Joi.number().min(18).max(150).optional().messages({
                "number.base": "Yosh raqam bo'lishi kerak",
                "number.min": "Yosh 0 dan kichik bo'lmasligi kerak",
                "number.max": "Yosh 150 dan katta bo'lmasligi kerak",
            }),
            phoneNumber: Joi.string()
                .trim()
                .pattern(this.telPatern)
                .optional()
                .messages({
                    "string.base": "Telefon raqam matn bo'lishi kerak",
                    "string.pattern.base": "Telefon raqam +998XXXXXXXXX formatida bo'lishi kerak",
                }),
            email: Joi.string()
                .email()
                .trim()
                .lowercase()
                .optional()
                .messages({
                    "string.base": "Email matn bo'lishi kerak",
                    "string.email": "Email noto'g'ri formatda",
                }),
            password: Joi.string()
                .min(8)
                .max(32)
                .pattern(this.passwordPatern)
                .optional()
                .messages({
                    "string.base": "Parol matn bo'lishi kerak",
                    "string.min": "Parol kamida {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.max": "Parol ko'pi bilan {#limit} ta belgidan iborat bo'lishi kerak",
                    "string.pattern.base": "Parol kamida 1 ta katta harf, 1 ta kichik harf, 1 ta raqam va 1 ta belgi bo'lishi kerak (@$!%*?&)",
                }),
            gender: Joi.string()
                .trim()
                .valid('male', 'female')
                .optional()
                .messages({
                    'string.base': 'Gender matn bo\'lishi kerak',
                    'any.only': 'Gender faqat male yoki female bo\'lishi kerak',
                    'any.required': 'Gender majburiy maydon',
                }),
        }).min(1)
        return author.validate(data, { abortEarly: false });
    }
}