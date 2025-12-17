const path = require("path");
const Summary = require("../models/Summary");
const mongoose = require("mongoose");
const appError = require("../utils/appError"); // Adjust path if necessary
const httpStatusText = require("../utils/httpStatusText"); // Adjust path if necessary


// Controller function to download a summary PDF
const downloadSummary = async (req, res, next) => {
    try {
        const { summaryId } = req.params;
        const summary = await Summary.findById(summaryId);

        if (!summary) {
            return res.status(404).json({
                status: httpStatusText.FAIL,
                message: "Summary not found",
            });
        }

        const filePath = path.join(__dirname, "..", "machine", summary.pdfPath);

        res.download(filePath, `summary_${summaryId}.pdf`, (err) => {
            if (err) {
                console.error("Download error:", err);
                res.status(500).json({
                    status: httpStatusText.ERROR,
                    message: "Could not download file",
                });
            }
        });
    } catch (error) {
        next(appError.create("Internal server error", 500, httpStatusText.ERROR));
    }
};


const retrieveSummaries = async (req, res, next) => {
    const summaries = await Summary.find();
    res.json({ 
        status: httpStatusText.SUCCESS, 
        data: { summaries } 
    });
};

module.exports = { 
    downloadSummary,
    retrieveSummaries
};
