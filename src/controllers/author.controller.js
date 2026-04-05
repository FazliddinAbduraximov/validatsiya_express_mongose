import { isValidObjectId } from "mongoose";
import { AuthorValidation } from "../validation/author/avtor.validation.js";
import authorModel from "../model/author.model.js";

const authorValidation = new AuthorValidation()

export class AuthorController {

    async createAuthor(req, res) {
        try {
            //validatorni ishlarish
            const {error, value}=authorValidation.createAuthorValidation(req.body);
            if (error) {
                return res.status(422).json({
                    statusCode: 422,
                    mesage: error.message
                })
            }
            const author = await authorModel.create(value);
            return res.status(201).json({
                statusCode: 201,
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getAuthor(req, res) {
        try {
            const { page = 1, limit = 5 } = req.query;
            const skip = (page - 1) * Number(limit);

            const [authors, total] = await Promise.all([
                await authorModel.find().skip(skip).limit(Number(limit)),
                await authorModel.countDocuments()
            ])

            return res.json({
                message: "Success",
                data: authors,
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async getAuthorById(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }

            const author = await authorModel.findById(req.params.id);

            if (!author) {
                return res.status(404).json({
                    message: "author not found"
                });
            }

            return res.json({
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    async updateAuthor(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    message: "Invalid objectId"
                });
            }
            const {error, value}=authorValidation.updateAuthorValidation(req.body);
            if (error) {
                return res.status(422).json({
                    statusCode: 422,
                    message: error.message
                })
            }

            const author = await authorModel.findByIdAndUpdate(
                req.params.id,
                value,
                { new: true, runValidators: true }           // ✅ returnDocument → new: true
            );

            if (!author) {
                return res.status(404).json({
                    statusCode:404,
                    message: "author not found"
                });
            }

            return res.status(200).json({
                statusCode:200,
                message: "Success",
                data: author
            });
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                message: error.message || 'Internal server error'
            });
        }
    }

    async deleteAuthor(req, res) {
        try {
            if (!isValidObjectId(req.params.id)) {
                return res.status(400).json({
                    statusCode:400,
                    message: "Invalid objectId"
                });
            }

            const author = await authorModel.findByIdAndDelete(req.params.id);

            if (!author) {
                return res.status(404).json({
                    statusCode:404,
                    message: "author not found"
                });
            }

            return res.status(200).json({
                statusCode:200,
                message: "Success",
                data: {}
            });
        } catch (error) {
            return res.status(500).json({
                statusCode:500,
                message: error.message || 'Internal server error'
            });
        }
    }
}