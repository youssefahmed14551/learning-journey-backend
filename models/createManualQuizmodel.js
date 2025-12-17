// const quizSchema = new mongoose.Schema({
//     lessonName: { type: String, required: true },
//     lessonId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Lesson' },
//     deadline: { type: Date, required: true },
//     questions: [
//         {
//             questionText: { type: String, required: true },
//             options: [
//                 {
//                     choiceText: { type: String, required: true }
//                 }
//             ],
//             correctAnswer: { type: String, required: true },
//             scorePercentage: { type: Number, default: 0 },
//             timesAnswered: { type: Number, default: 0 }
//         }
//     ]
// });
