const userAnswers = require("../models/userAnswers.model");
const modelAnswer = require("../models/modelAnswer.model");
const quizResult = require("../models/quizResult.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");
const Quiz = require("../models/quiz.model");
const User = require("../models/user.model");

const submitUserAnswers = asyncWrapper(async (req, res, next) => {
    const quizId = req.params.id;
    const userId = req.currentUser.id;
    const { answers } = req.body;

    const user = await User.findById(userId);
    const quiz = await Quiz.findById(quizId);

    if (!user || !quiz) {
        return res.status(404).json({ status: httpStatusText.FAIL, message: 'User or quiz not found' });
    }

    if (quiz.deadline && new Date() > new Date(quiz.deadline)) {
        return res.status(400).json({ status: httpStatusText.FAIL, message: 'Quiz deadline has passed' });
    }

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
        return res.status(400).json({ status: httpStatusText.FAIL, message: 'Answers must be provided' });
    }

    // Save user answers
    await new userAnswers({
        userId,
        userName: `${user.firstName} ${user.lastName}`,
        quizId,
        answers
    }).save();

    const totalQuestions = quiz.questions.length;
    let correctAnswers = 0;
    const details = [];

    for (let i = 0; i < totalQuestions; i++) {
        const question = quiz.questions[i];
        const correctAnswer = (question.correctAnswer || "").trim().toLowerCase();

        // Match answer by questionId (not index)
        const userAnswerObj = answers.find(a => String(a.questionIndex) === String(question._id));
        const userAnswer = (userAnswerObj?.answerText || "").trim().toLowerCase();

        const isCorrect = correctAnswer === userAnswer;
        if (isCorrect) correctAnswers++;

        // Update stats
        if (typeof question.timesAnswered === 'number') {
            question.timesAnswered++;
        } else {
            question.timesAnswered = 1;
        }

        if (typeof question.scorePercentage === 'number') {
            const current = question.scorePercentage;
            question.scorePercentage = ((current * (question.timesAnswered - 1)) + (isCorrect ? 1 : 0)) / question.timesAnswered;
        } else {
            question.scorePercentage = isCorrect ? 1 : 0;
        }

        details.push({
            _id: question._id,
            questionText: question.questionText,
            userAnswer,
            correctAnswer,
            isCorrect
        });
    }

    // Save quiz result
    const scorePercentage =` ${Math.round((correctAnswers / totalQuestions) * 100)} %`;
    const newResult = new quizResult({
        quizId,
        userId,
        correctAnswers,
        totalQuestions,
        score: scorePercentage,
        details,
        createdAt: new Date(),
        updatedAt: new Date()
    });

    await newResult.save();
    await quiz.save();

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: newResult
    });
});

module.exports = {
    submitUserAnswers,
};
