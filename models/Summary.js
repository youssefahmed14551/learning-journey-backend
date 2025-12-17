const mongoose = require("mongoose");

const summarySchema = new mongoose.Schema({
    lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lesson",
        required: true
    },
    summaryText: {
        type: String,
        required: true
    },
    pdfPath: {
        type: String,
        required: true
    },
    
});

module.exports = mongoose.model("Summary", summarySchema);
