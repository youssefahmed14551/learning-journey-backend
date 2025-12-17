const Quiz = require("../models/quiz.model");
const ModelAnswer = require("../models/modelAnswer.model");
const userAnswers = require("../models/userAnswers.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");

// ✅ DELETE a model answer by ID
const deleteModelAnswer = asyncWrapper(async (req, res, next) => {
    const modelAnswerId = req.params.modelAnswerId;

    const modelAnswer = await ModelAnswer.findById(modelAnswerId);
    if (!modelAnswer) {
        const error = appError.create('Model answer not found', 404, httpStatusText.FAIL);
        return next(error);
    }

    await ModelAnswer.deleteOne({ _id: modelAnswerId });
    res.json({ status: httpStatusText.SUCCESS, data: null });
});

// // ✅ GET model answers (from the quiz.questions)
// const getModelAnswer = asyncWrapper(async (req, res, next) => {
//     const quizId = req.params.quizId;
//     const userId = req.currentUser.id;

//     const quiz = await Quiz.findById(quizId);
//     if (!quiz) {
//         const error = appError.create('Quiz not found', 400, httpStatusText.FAIL);
//         return next(error);
//     }

//     const isQuizAnswered = await userAnswers.findOne({ quizId, userId });
//     if (!isQuizAnswered) {
//         const error = appError.create('You should take the quiz first', 400, httpStatusText.FAIL);
//         return next(error);
//     }

//     // Extract model answers directly from the quiz
//     const modelAnswers = quiz.questions.map((question) => ({
//         questionId: question._id,
//         questionText: question.questionText,
//         correctAnswer: question.correctAnswer,
//     }));

//     res.status(200).json({
//         status: httpStatusText.SUCCESS,
//         data: { modelAnswers },
//     });
// });


const getModelAnswer = asyncWrapper(async (req, res, next) => {
    const quizId = req.params.quizId;
    const userId = req.currentUser.id;
    const userRole = req.currentUser.role;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
        const error = appError.create('Quiz not found', 400, httpStatusText.FAIL);
        return next(error);
    }

    // If the requester is a student, check if they've answered the quiz first
    if (userRole === 'STUDENT') {
        const isQuizAnswered = await userAnswers.findOne({ quizId, userId });
        if (!isQuizAnswered) {
            const error = appError.create('You should take the quiz first', 400, httpStatusText.FAIL);
            return next(error);
        }
    }

    // For TEACHER or STUDENT, return model answers (but source depends on app design)
    const modelAnswers = quiz.questions.map((question) => ({
        questionId: question._id,
        questionText: question.questionText,
        correctAnswer: question.correctAnswer,
    }));

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: { modelAnswers },
    });
});


module.exports = {
    deleteModelAnswer,
    getModelAnswer
};