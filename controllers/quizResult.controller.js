// const quizResult = require("../models/quizResult.model");
// const asyncWrapper = require("../middleware/asyncWrapper");
// const httpStatusText = require("../utils/httpStatusText");
// const User = require("../models/user.model");
// const userRoles = require("../utils/userRoles");
// const mongoose = require('mongoose');
// // Get all results for a specific user
// const getResultsByUser = asyncWrapper(async (req, res) => {
//     const { userId } = req.params;
//     const results = await quizResult.find({ userId }).populate('quizId');
//     const returnedData = [];
//     for (let i = 0; i < results.length; i++) {
//         const lesson = results[i].quizId.lessonName;
//         const lessonScore = results[i].score;
//         returnedData.push({
//             lesson,
//             lessonScore,
//         })

//     }
//     res.status(200).json({ status: httpStatusText.SUCCESS, data: returnedData });
// });

// const studentsResultsReport = asyncWrapper(async (req, res) => {
//     const students = await User.find({ role: 'STUDENT' }).select('_id firstName lastName email');
//     const returnedData = [];
//     for (let i = 0; i < students.length; i++) {
//         const userId = students[i]._id;
//         const results = await quizResult.find({ userId }).populate('quizId');
//         const singleStudentResults = [];
//         for (let j = 0; j < results.length; j++) {
//             const lesson = results[j].quizId.lessonName;
//             const lessonScore = results[j].score;
//             singleStudentResults.push({
//                 lesson,
//                 lessonScore,
//             });
//         }
//         if (singleStudentResults.length != 0) {
//             returnedData.push({
//                 studentId: userId,
//                 firstName: students[i].firstName,
//                 lastName: students[i].lastName,
//                 results: singleStudentResults
//             });
//         }

//     }
//     return res.status(200).json({ status: httpStatusText.SUCCESS, data: returnedData });

// });
// //

// const getChildrenOfSpecificParent = asyncWrapper(async (req, res, next) => {
    
//     const parent = await User.findById(req.params.id);
//     if (!parent || parent.role !== userRoles.PARENT) {
//         const error = appError.create("No parent found with the given ID", 400, httpStatusText.FAIL);
//         return res.status(error.statusCode).json({ error });
//     }
//     const returnedData = [];
//     // console.log(parent.childernEmails);
    
//     for (let i = 0; i < parent.childernEmails.length; i++) {
//         const studentId = parent.childernEmails[i].studentId;
//         const studentId2 = parent.childernEmails[i].studentId;
//         const studentEmail = parent.childernEmails[i].email;

//         const quizs = await quizResult.find({ userId: studentId }).populate('quizId');
//         // console.log({userId: parent.childernEmails[i].studentId,quizs});
        
//         returnedData.push({
//             studentId,
//             studentEmail,
//             quizs: quizs.map(quiz => ({
//                 lessonName: quiz.quizId.lessonName,
//                 score: quiz.score,
//             }))
//         })

//     }
//     return res.status(200).json({
//         status: httpStatusText.SUCCESS,
//         data: returnedData
//     });
// });
// // Get all results for a specific quiz
// const getResultsByQuiz = asyncWrapper(async (req, res) => {
//     const { quizId } = req.params;
//     const results = await quizResult.find({ quizId }).populate('userId');
//     res.status(200).json({ status: httpStatusText.SUCCESS, data: results });
// });

// // Get a specific result (by quizId and userId)
// const getResultForUserQuiz = asyncWrapper(async (req, res) => {
//     const { quizId, userId } = req.params;
//     const result = await quizResult.findOne({ quizId, userId }).populate('quizId userId');
//     if (!result) {
//         return res.status(404).json({ status: httpStatusText.FAIL, data: 'Result not found' });
//     }
//     res.status(200).json({ status: httpStatusText.SUCCESS, data: result });
// });

// module.exports = {
//     getResultsByUser,
//     getResultsByQuiz,
//     getResultForUserQuiz,
//     studentsResultsReport,
//     getChildrenOfSpecificParent
// };














const quizResult = require("../models/quizResult.model");
const asyncWrapper = require("../middleware/asyncWrapper");
const httpStatusText = require("../utils/httpStatusText");
const User = require("../models/user.model");
const userRoles = require("../utils/userRoles");
const mongoose = require('mongoose');

// Get all results for a specific user
const getResultsByUser = asyncWrapper(async (req, res) => {
    const { userId } = req.params;
    const results = await quizResult.find({ userId }).populate('quizId');

    const returnedData = results.map(result => {
        const quiz = result.quizId;
        return {
            lesson: quiz?.lessonName || 'Unknown Lesson',
            lessonScore: result.score || '0 %',
        };
    });

    res.status(200).json({ status: httpStatusText.SUCCESS, data: returnedData });
});

const studentsResultsReport = asyncWrapper(async (req, res) => {
    const students = await User.find({ role: 'STUDENT' }).select('_id firstName lastName email');
    const returnedData = [];

    for (let student of students) {
        const results = await quizResult.find({ userId: student._id }).populate('quizId');

        const singleStudentResults = results.map(result => ({
            lesson: result.quizId?.lessonName || 'Unknown Lesson',
            lessonScore: result.score || '0 %',
        }));

        if (singleStudentResults.length > 0) {
            returnedData.push({
                studentId: student._id,
                firstName: student.firstName,
                lastName: student.lastName,
                results: singleStudentResults
            });
        }
    }

    res.status(200).json({ status: httpStatusText.SUCCESS, data: returnedData });
});

const getChildrenOfSpecificParent = asyncWrapper(async (req, res, next) => {
    const parent = await User.findById(req.params.id);
    if (!parent || parent.role !== userRoles.PARENT) {
        const error = appError.create("No parent found with the given ID", 400, httpStatusText.FAIL);
        return res.status(error.statusCode).json({ error });
    }

    const returnedData = [];

    for (let child of parent.childernEmails || []) {
        const studentId = child.studentId;
        const studentEmail = child.email;

        const quizs = await quizResult.find({ userId: studentId }).populate('quizId');

        returnedData.push({
    studentId,
    studentEmail,
    quizGrades: quizs.map(quiz => ({
        lessonName: quiz.quizId?.lessonName || 'Unknown Lesson',
        score: quiz.score || '0 %',
    }))
});

    }

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: returnedData
    });
});

// Get all results for a specific quiz
// const getResultsByQuiz = asyncWrapper(async (req, res) => {
//     const { quizId } = req.params;
//     const results = await quizResult.find({ quizId }).populate('userId');
//     res.status(200).json({ status: httpStatusText.SUCCESS, data: results });
// });

// /////////////////////////



// const getResultsByQuiz = asyncWrapper(async (req, res) => {
//     const { quizId } = req.params;

//     const results = await quizResult.find({ quizId })
//         .populate({
//             path: 'userId',
//             select: 'email' // this gives you access to user email
//         });

//     const formattedResults = results.map(result => ({
//         email: result.userId?.email || 'Unknown',
//         score: result.score ?? '0'
//     }));

//     res.status(200).json({
//         status: httpStatusText.SUCCESS,
//         data: formattedResults
//     });
// });




const getResultsByQuiz = asyncWrapper(async (req, res) => {
    const { quizId } = req.params;

    const results = await quizResult.find({ quizId })
        .populate({
            path: 'userId',
            select: 'email'
        })
        .populate({
            path: 'quizId',
            populate: {
                path: 'lessonId',
                select: 'name' // make sure your Lesson schema has name
            }
        });

    const formattedResults = results.map(result => ({
        email: result.userId?.email || 'Unknown',
        lessonName: result.quizId?.lessonId?.name || 'Unknown',
        score: result.score ?? '0'
    }));

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: formattedResults
    });
});



const getAllResults = asyncWrapper(async (req, res) => {
    const results = await quizResult.find({})
        .populate({
            path: 'userId',
            select: 'email'
        })
        .populate({
            path: 'quizId',
            populate: {
                path: 'lessonId',
                select: 'name'
            }
        });

    const filteredResults = results.filter(result =>
        result.userId && result.userId.email && result.userId.email !== 'Unknown'
    );

    const formattedResults = filteredResults.map(result => ({
        email: result.userId.email,
        lessonName: result.quizId?.lessonId?.name || 'Unknown',
        score: result.score ?? '0'
    }));

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: formattedResults
    });
});


// Get a specific result (by quizId and userId)
const getResultForUserQuiz = asyncWrapper(async (req, res) => {
    const { quizId, userId } = req.params;
    const result = await quizResult.findOne({ quizId, userId }).populate('quizId userId');
    if (!result) {
        return res.status(404).json({ status: httpStatusText.FAIL, data: 'Result not found' });
    }
    res.status(200).json({ status: httpStatusText.SUCCESS, data: result });
});

module.exports = {
    getResultsByUser,
    getResultsByQuiz,
    getResultForUserQuiz,
    studentsResultsReport,
    getChildrenOfSpecificParent,
    getAllResults
};