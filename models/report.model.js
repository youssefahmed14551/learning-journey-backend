// const mongoose = require("mongoose");

// const reportSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true
//     },
//     quizId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Quiz",
//       required: true
//     },
//     correctAnswers: {
//       type: Number,
//       required: true
//     },
//     totalQuestions: {
//       type: Number,
//       required: true
//     },
//     score: {
//       type: Number,
//       required: true
//     },
//     details: [
//       {
//         questionText: String,
//         userAnswer: String,
//         correctAnswer: String,
//         isCorrect: Boolean
//       }
//     ]
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Report", reportSchema);
