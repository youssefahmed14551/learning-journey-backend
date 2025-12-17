const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz.controller');
const verifyToken = require("../middleware/verifyToken");
const allowedTo = require("../middleware/allowedTo");
const userRoles = require("../utils/userRoles");

router.route('/:lessonId')  // ignore this
    .post( quizController.createQuiz)  // ignore this 
//  .get(quizController.retrieveLessonQuizes)  // ignore this 

router.route('/:quizId')
    .delete(verifyToken,  quizController.deleteQuiz)
    .get(verifyToken, quizController.retrieveQuiz)
    // .get(verifyToken, quizController.retrieveQuiz)
    
router.route('/:id')
    .get(verifyToken, quizController.retrieveQuiz); // Corrected this line   // ignore this

router.route('/')
    .get(verifyToken, quizController.retrieveQuizes)  // this is for students
                                                   //when they enter exam panal all quizes should appear


// router.post('/dummy/:lessonId', quizController.createDummyQuiz);

module.exports = router;
