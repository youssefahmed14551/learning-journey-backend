// const Quiz = require("../models/quiz.model");
// const User = require("../models/user.model")
// const ModelAnswer = require("../models/modelAnswer.model");
// const userAnswers = require("../models/userAnswers.model");
// const quizResult = require("../models/quizResult.model");
// const Lesson = require("../models/lesson.model");
// const asyncWrapper = require("../middleware/asyncWrapper");
// const httpStatusText = require("../utils/httpStatusText");
// const appError = require("../utils/appError");
// const path = require("path");
// const { spawn } = require('child_process');
// const createManualQuiz=require("../models/createManualQuizmodel");

// const createManualQuiz = asyncWrapper(async (req, res, next) => {
//     const { lessonName, lessonId, deadline, questions } = req.body;

//     if (!lessonName || !lessonId || !Array.isArray(questions) || questions.length === 0) {
//         const error = appError.create("Missing or invalid quiz data", 400, httpStatusText.FAIL);
//         return res.status(error.statusCode).json({ error });
//     }

//     try {
//         const quiz = new Quiz({
//             lessonName,
//             lessonId,
//             deadline: deadline ? new Date(deadline) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//             questions
//         });

//         await quiz.save();

//         res.status(201).json({
//             status: httpStatusText.SUCCESS,
//             data: quiz
//         });
//     } catch (err) {
//         console.error("Error saving quiz:", err);
//         const error = appError.create("Error saving quiz", 500, httpStatusText.FAIL);
//         return res.status(error.statusCode).json({ error });
//     }
// });

// module.exports =
// {
//     createManualQuiz
// }