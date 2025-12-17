const express = require("express");
const router = express.Router();
const { downloadSummary } = require("../controllers/summaryController");
const { retrieveSummaries } = require("../controllers/summaryController");


// Define route for downloading a summary
router.get("/download/:summaryId", downloadSummary);

router.get("/",retrieveSummaries);

module.exports = router;
