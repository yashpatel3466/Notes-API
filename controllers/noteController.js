const Note = require("../models/Note");

// CREATE NOTE
const createNote = async (req, res) => {
    try {
        const note = await Note.create(req.body);

        res.status(201).json({
            message: "Note created successfully",
            data: note
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// GET ALL NOTES
const getAllNotes = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            category,
            isPinned,
            sort = "createdAt",
            order = "desc"
        } = req.query;

        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        // Validate pagination
        if (
            !Number.isInteger(pageNumber) ||
            !Number.isInteger(limitNumber) ||
            pageNumber < 1 ||
            limitNumber < 1 ||
            limitNumber > 100
        ) {
            return res.status(400).json({
                message: "Invalid page or limit"
            });
        }

        // Filtering
        const filter = {};

        if (category) {
            filter.category = category;
        }

        if (isPinned !== undefined) {
            if (isPinned !== "true" && isPinned !== "false") {
                return res.status(400).json({
                    message: "isPinned must be true or false"
                });
            }

            filter.isPinned = isPinned === "true";
        }

        // Sorting
        const allowedSortFields = ["title", "createdAt", "updatedAt"];

        if (
            !allowedSortFields.includes(sort) ||
            !["asc", "desc"].includes(order)
        ) {
            return res.status(400).json({
                message: "Invalid sorting parameters"
            });
        }

        const sortOption = {};
        sortOption[sort] = order === "asc" ? 1 : -1;

        // Pagination
        const skip = (pageNumber - 1) * limitNumber;

        const totalNotes = await Note.countDocuments(filter);

        const notes = await Note.find(filter)
            .populate("user", "name email")
            .sort(sortOption)
            .skip(skip)
            .limit(limitNumber);

        res.status(200).json({
            message: "Notes fetched successfully",
            page: pageNumber,
            limit: limitNumber,
            totalNotes: totalNotes,
            totalPages: Math.ceil(totalNotes / limitNumber),
            count: notes.length,
            data: notes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET SINGLE NOTE
const getNoteById = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id)
            .populate("user", "name email");

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            data: note
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// UPDATE NOTE
const updateNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully",
            data: note
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE NOTE
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};