const Quiz = require("../models/quiz.model");
const User = require("../models/user.model")
const ModelAnswer = require("../models/modelAnswer.model");
const userAnswers = require("../models/userAnswers.model");
const quizResult = require("../models/quizResult.model");
const Lesson = require("../models/lesson.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const httpStatusText = require("../utils/httpStatusText");
const appError = require("../utils/appError");
const path = require("path");
const { spawn } = require('child_process');

// Create Quiz
const createQuiz = asyncWrapper(async (req, res, next) => {
    const lessonId = req.params.lessonId;

    // Validate lesson existence
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
        const error = appError.create('Lesson not found', 404, httpStatusText.FAIL);
        return next(error);
    }

    // Check if quiz already exists
    const quizExists = await Quiz.findOne({ lessonId: req.params.lessonId });
    if (quizExists) {
        const error = appError.create('Lesson already has a quiz', 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    const lessonName = lesson.name;
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 7); // 7-day deadline

    const lessonfile = lesson.pdfFile;
    const pdfPath = path.join(__dirname, '../uploads', lessonfile);

    const process = spawn('python', ['machine/Quiz_data.py', pdfPath]);

    let questions = null;
    let answers = null;

    process.stdout.on('data', (data) => {
        const output = data.toString();
        const prints = output.split('\n');
        questions = JSON.parse(prints[0]); // Questions
        answers = JSON.parse(prints[1]);   // Answers
    });

    process.stderr.on('data', (data) => {
        console.error("Python Script Error:", data.toString());
        const error = appError.create("Error in generating the quiz", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    });

    process.on('close', async (code) => {
        if (code !== 0) {
            const error = appError.create("Python script execution failed", 500, httpStatusText.FAIL);
            return res.status(error.statusCode).json({ error });
        }

        // Ensure questions and answers are available
        if (!questions || !answers) {
            const error = appError.create("No data received from Python script", 500, httpStatusText.FAIL);
            return res.status(error.statusCode).json({ error });
        }

        try {
            const newQuiz = new Quiz({
                lessonName: lessonName,
                lessonId: lessonId,
                deadline: deadline,
                questions: questions
            });

            await newQuiz.save();

            const newModelAnswer = new ModelAnswer({
                quizId: newQuiz._id.toString(),
                answers: answers
            });

            await newModelAnswer.save();

            res.status(200).json({
                status: httpStatusText.SUCCESS,
                data: { quiz: newQuiz, modelAnswer: newModelAnswer }
            });
        } catch (err) {
            console.error(err);
            const errorResponse = appError.create("Error saving quiz or model answer", 500, httpStatusText.FAIL);
            return res.status(errorResponse.statusCode).json({ error: errorResponse });
        }
    });
});


const deleteQuiz = asyncWrapper(async (req, res, next) => {
    const quizId = req.params.quizId
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
        const error = appError.create('quiz not found', 404, httpStatusText.FAIL)
        return next(error)
    }
    else {
        await Quiz.deleteOne({ _id: quizId })
        await ModelAnswer.deleteOne({ quizId : quizId })
        await userAnswers.deleteMany({quizId:quizId})
        await quizResult.updateMany(
            {'quizGrades.quizId' : quizId},
            {$pull:{quizGrades : {quizId : quizId }}}
        )
        return res.json({ status: httpStatusText.SUCCESS, data: null })

    }
});

const retrieveQuiz = asyncWrapper(async (req, res, next) => {
    const userId = req.currentUser.id;
    const user = await User.findById(userId);
    const quiz = await Quiz.findById(req.params.quizId);
    if (!quiz) {
        const error = appError.create('quiz not found', 404, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    let alreadyAnswered = false;

    if (user.role === "STUDENT") {
        const isQuizAnswered = await userAnswers.findOne({ quizId: req.params.quizId, userId: user._id });
        alreadyAnswered = !!isQuizAnswered;
    }

    res.json({
        status: httpStatusText.SUCCESS,
        data: {
            quiz,
            alreadyAnswered
        }
    });
});




const retrieveQuizes = asyncWrapper(async (req, res, next) => {
    const quiz = await Quiz.find()
    res.json({ status: httpStatusText.SUCCESS, data: { quiz } })
});

// const retrieveLessonQuizes = asyncWrapper(async (req, res, next) => {
//     const lessonId = req.params.lessonId;
//     const lesson = Lesson.findById(lessonId)
//     if (!lesson) {
//         const error = appError.create('lesson not found', 404, httpStatusText.FAIL)
//         return next(error)
//     }
//     const quizes = await Quiz.find({ lessonId: lessonId })
//     console.log(quizes)
//     if (!quizes) {
//         const error = appError.create('no quizes found for this lesson', 404, httpStatusText.FAIL)
//         return next(error)
//     }
//     else
//         return res.json({ status: httpStatusText.SUCCESS, data: { quizes } })
// })


// const createDummyQuiz = asyncWrapper(async (req, res, next) => {
//     const lessonId = req.params.lessonId;

//     const lesson = await Lesson.findById(lessonId);
//     if (!lesson) {
//         const error = appError.create('Lesson not found', 404, httpStatusText.FAIL);
//         return next(error);
//     }

//     const quizExists = await Quiz.findOne({ lessonId });
//     if (quizExists) {
//         const error = appError.create('Lesson already has a quiz', 400, httpStatusText.FAIL);
//         return res.status(error.statusCode).json({ error });
//     }

//     const deadline = new Date();
//     deadline.setDate(deadline.getDate() + 7); 

    
//     const questions = [
//         {
//             question: "What is the capital of France?",
//             choices: ["Berlin", "Paris", "Rome"],
//         },
//         {
//             question: "Which planet is known as the Red Planet?",
//             choices: ["Earth", "Mars", "Venus"],
//         }
//     ];

//     const answers = ["Paris", "Mars"];

//     try {
//         const newQuiz = new Quiz({
//             lessonName: lesson.name,
//             lessonId,
//             deadline,
//             questions
//         });

//         await newQuiz.save();

//         const newModelAnswer = new ModelAnswer({
//             quizId: newQuiz._id.toString(),
//             answers
//         });

//         await newModelAnswer.save();

//         return res.status(200).json({
//             status: httpStatusText.SUCCESS,
//             data: {
//                 quiz: newQuiz,
//                 modelAnswer: newModelAnswer
//             }
//         });
//     } catch (err) {
//         console.error(err);
//         const error = appError.create("Error saving quiz or model answer", 500, httpStatusText.FAIL);
//         return res.status(error.statusCode).json({ error });
//     }
// });


module.exports = {
    createQuiz,
    deleteQuiz,
    retrieveQuiz, // Corrected the name here
    retrieveQuizes,
    // retrieveLessonQuizes
    // createDummyQuiz
};


