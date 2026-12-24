const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
        minlength: 3,
        maxlength: 100
    },

    content: {
        type: String,
        required: [true, "Content is required"]
    },

    category: {
        type: String,
        enum: ["Study", "Personal", "Work", "Other"],
        default: "Other"
    },

    isPinned: {
        type: Boolean,
        default: false
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {
    timestamps: true
});

noteSchema.index({ user: 1, category: 1 });

module.exports = mongoose.model("Note", noteSchema);