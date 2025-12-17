// const Report = require("../models/report.model");
// const User = require("../models/user.model");
// const Quiz = require("../models/quiz.model");
// const asyncWrapper = require("../middleware/asyncWrapper");
// const appError = require("../utils/appError");
// const httpStatusText = require("../utils/httpStatusText");
// const mongoose = require('mongoose');

// // [Admin/Teacher] Get all reports of a specific student
// const getStudentReportsById = asyncWrapper(async (req, res, next) => {
//   const studentId = req.params.id;

//   const reports = await Report.find({ userId: studentId })
//     .populate("quizId", "lessonName deadline")
//     .populate("userId", "firstName lastName email");

//   if (!reports || reports.length === 0) {
//     return next(appError.create("No reports found for this student", 404));
//   }

//   res.status(200).json({ status: httpStatusText.SUCCESS, data: reports });
// });

// // [Parent] View child's reports using their email
// const getChildReportByEmail = asyncWrapper(async (req, res, next) => {
//   const parent = req.currentUser;
//   const { childEmail } = req.query;

//   if (!parent.childernEmails.includes(childEmail)) {
//     return next(appError.create("This email is not your child", 403));
//   }

//   const child = await User.findOne({ email: childEmail });
//   if (!child) {
//     return next(appError.create("Child not found", 404));
//   }

//   const reports = await Report.find({ userId: child._id })
//     .populate("quizId", "lessonName deadline")
//     .populate("userId", "firstName lastName email");

//   res.status(200).json({ status: httpStatusText.SUCCESS, data: reports });
// });

// // [Admin/Teacher] Delete a report by report ID
// const deleteReport = asyncWrapper(async (req, res, next) => {
//   const reportId = req.params.id;

//   const deleted = await Report.findByIdAndDelete(reportId);
//   if (!deleted) {
//     return next(appError.create("Report not found", 404));
//   }

//   res.status(200).json({ status: httpStatusText.SUCCESS, message: "Report deleted" });
// });

// // [Student] View own reports
// // const getMyReports = asyncWrapper(async (req, res, next) => {
// //   const userId = new mongoose.Types.ObjectId(req.currentUser.id);

// //   console.log("Fetching reports for userId:", userId);

// //   const reports = await Report.find({ userId })
// //     .populate("quizId", "lessonName deadline")
// //     .populate("userId", "firstName lastName email");

// //   console.log("Reports found:", reports.length);

// //   res.status(200).json({ status: httpStatusText.SUCCESS, data: reports });
// // });



// const getMyReports = asyncWrapper(async (req, res, next) => {
//   const userId = req.currentUser.id;

//   const reports = await quizResult.find({ userId })
//     .populate("quizId", "lessonName deadline")
//     .select("-__v");

//   // Optionally, you can map results to add missing info if needed, e.g., add correctAnswer in details
//   // but from your data, it seems details don't have correctAnswer field saved; you might want to add it in submission.

//   res.status(200).json({
//     status: httpStatusText.SUCCESS,
//     data: reports
//   });
// });



// module.exports = {
//   getStudentReportsById,
//   getChildReportByEmail,
//   deleteReport,
//   getMyReports
// };
