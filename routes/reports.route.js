// const express = require('express');
// const router = express.Router();
// const reportController = require('../controllers/report.controller'); // Fixed path
// const  verifyToken  = require('../middleware/verifyToken');
// const allowedTo = require('../middleware/allowedTo');
// const userRoles = require('../utils/userRoles');
// const quizController = require('../controllers/quiz.controller');
// const quizResultController = require('../controllers/quizResult.controller');




// // Example reports routes
// router.route('/reports/my')
//   .get(verifyToken, allowedTo(userRoles.STUDENT), reportController.getMyReports);

// router.route('/reports/student/:studentId')
//   .get(verifyToken, allowedTo(userRoles.TEACHER, userRoles.ADMIN), reportController.getStudentReportsById);

// router.route('/reports/:reportId')
//   .delete(verifyToken, allowedTo(userRoles.TEACHER, userRoles.ADMIN), reportController.deleteReport);

//   router.route('/reports/child')
//   .get(verifyToken, allowedTo(userRoles.PARENT), reportController.getChildReportByEmail);

// module.exports = router;