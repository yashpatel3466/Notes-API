const Note = require("../models/Note");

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

const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Notes fetched successfully",
            count: notes.length,
            data: notes
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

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

const deleteNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(
            req.params.id
        );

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

