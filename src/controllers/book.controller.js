import bookModel from "../model/book.model.js";
import authorModel from "../model/author.model.js";
import { isValidObjectId } from "mongoose";
import { BookValidation } from "../validation/book/book.validation.js";

const bookValidation = new BookValidation()

export class BookController {
    async createBook(req, res) {
        try {
            const {error, value}= bookValidation.createBookvalidation(req.body);
            if (error) {
                return res.status(422).json({
                    statusCode: 422,
                    errors: error.details.map(err => err.message)
                });
            }
            if (!isValidObjectId(value.author_id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: 'Invalid objectId',
                })
            };
            const author = await authorModel.findById(value.author_id);
            if (!author) {
                return res.status(404).json({
                    statusCode: 404,
                    message: 'Author not found',
                })
            }
            const book = await bookModel.create(value);
            return res.status(201).json({
                statusCode: 201,
                message: 'Success',
                data: book
            })
        } catch (error) {
            return res.status(500).json({
                message: error.message || 'Internal server error'
            })
        }
    }

    async getBook(req, res) {
        try {
            const { page = 1, limit = 10, author_id } = req.query;

            const filter = {};
            if (author_id) {
                if (!isValidObjectId(author_id)) {
                    return res.status(400).json({
                        statusCode: 400,
                        message: "Invalid author objectId",
                    });
                }
                filter.author_id = author_id;
            }

            const skip = (page - 1) * limit;
            const [books, total] = await Promise.all([
                bookModel.find(filter).populate("author_id").skip(skip).limit(Number(limit)),
                bookModel.countDocuments(filter),
            ]);

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: books,
                meta: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / limit),
                },
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || "Internal server error",
            });
        }
    }

    async getBookById(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            const book = await bookModel.findById(id).populate("author_id");
            if (!book) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Book not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "Success",
                data: book,
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || 'Internal server error'
            })
        }
    }

    async updateBook(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            const {error, value}= bookValidation.updateBookvalidation(req.body);
            if (error) {
                return res.status(422).json({
                    statusCode: 422,
                    errors: error.details.map(err => err.message)
                });
            }

            if (value.author_id !== undefined) {
                if (!isValidObjectId(value.author_id)) {
                    return res.status(400).json({
                        statusCode: 400,
                        message: "Invalid author objectId",
                    });
                }
                const author = await authorModel.findById(value.author_id);
                if (!author) {
                    return res.status(404).json({
                        statusCode: 404,
                        message: "Author not found",
                    });
                }
            }

            const book = await bookModel.findByIdAndUpdate(id, value, { new: true, runValidators: true });

            if (!book) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Book not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "Successfully updated",
                data: book,
            });
        } catch (error) {
            return res.status(500).json({
                message: error.message || 'Internal server error'
            })
        }
    }

    async deleteBook(req, res) {
        try {
            const { id } = req.params;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "Invalid objectId",
                });
            }

            const book = await bookModel.findByIdAndDelete(id);
            if (!book) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "Book not found",
                });
            }
            return res.status(200).json({
                statusCode:200,
                message:'Success',
                data:{}
            })
        } catch (error) {
            return res.status(500).json({
                message: error.message || 'Internal server error'
            })
        }
    }
}