const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    correctAnswers: Number,
    totalQuestions: Number,
    score: String, // As a percentage
    details: [
        {
            _id: mongoose.Schema.Types.ObjectId,
            questionText: String,
            userAnswer: String,
            correctAnswer: String,
            isCorrect: Boolean
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('quizResult', resultSchema);
