require("dotenv").config()
const express = require("express")
const cors = require("cors")
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const path = require("path")
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


const mongoose = require("mongoose")


const httpStatusText = require("./utils/httpStatusText")


mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("connected to Mongo Database Compass successfully")
})

const userRoute = require("./routes/user.route")
const lessonRouter = require("./routes/lesson.route")
const quizRouter = require("./routes/quiz.route")
const modelRouter = require("./routes/modelAnswer.route")
// const submitQuizRoute = require("./routes/submitQuiz.route")
const AnswersRouter = require("./routes/userAnswers.route")
const reportRouter = require("./routes/reports.route")
const summaryRoute = require("./routes/summaryRoutes");// Import the summary routes
const quizResultRoutes = require("./routes/quizResultRoutes");
const createManualQuizs = require("./routes/createManualQuiz.route");


app.use("/api/quizzes", quizResultRoutes);  //report
app.use("/summary", summaryRoute); // Use the summary routes with '/summary' prefix
app.use("/user", userRoute)
app.use("/lessons", lessonRouter)
app.use("/quizes", quizRouter)
app.use("/modelAnswer", modelRouter)
// app.use('/submitQuiz', submitQuizRoute)
app.use("/Answers",AnswersRouter)
// app.use("/report",reportRouter)


app.all('*', (req, res) => {
    return res.status(404).json({ status: httpStatusText.ERROR, msg: 'this resource is not avaliable', code: 404 })
})

app.use((error, req, res, next) => {
    res.status(error.statusCode || 500).json({ status: error.statusText || httpStatusText.ERROR, msg: error.message, code: error.statusCode || 500, data: null })
})
app.listen(process.env.PORT, () => {
    console.log("Back-end server is running on port 4000 successfully")
})