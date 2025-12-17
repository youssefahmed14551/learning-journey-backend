const express = require("express");
const router = express.Router();
const resultController = require("../controllers/quizResult.controller");
const verifyToken = require("../middleware/verifyToken");
const allowedTo = require("../middleware/allowedTo");
const userRoles = require("../utils/userRoles");

// Must be authenticated to access results
router.get('/getChildrenResultsOfSpecificParent/:id', resultController.getChildrenOfSpecificParent);  //perant
router.get('/user/:userId', resultController.getResultsByUser);  //user,st
router.get('/quiz/:quizId', verifyToken, allowedTo(userRoles.ADMIN, userRoles.TEACHER), resultController.getResultsByQuiz); 
router.get('/:quizId/:userId', resultController.getResultForUserQuiz);
router.get('/students-results', resultController.studentsResultsReport); // ignore this
router.get('/quiz-results', verifyToken, allowedTo(userRoles.ADMIN, userRoles.TEACHER), resultController.getAllResults); //admin , te

module.exports = router;