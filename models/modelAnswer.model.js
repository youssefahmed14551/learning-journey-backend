// const mongoose = require('mongoose');

// // const modelAnswersSchema = new mongoose.Schema({
// //     quizId: {
// //         type: mongoose.Schema.Types.ObjectId,
// //         ref: 'Quiz',
// //         required: true
// //     },
// //     answers: [
// //         {
// //             answerText: {
// //                 type: String,
// //                 required: true
// //             }
// //         }
// //     ]
// // }
// // )

// // module.exports = mongoose.model('ModelAnswer', modelAnswersSchema);


// // const mongoose = require('mongoose');

// const modelAnswersSchema = new mongoose.Schema({
//     quizId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'Quiz',
//         required: true
//     },
//     answers: [
//         {
//             _id: {
//                 type: mongoose.Schema.Types.ObjectId, // Explicitly define _id for each answer
//                 auto: true // Automatically generate a unique _id for each answer
//             },
//             answerText: {
//                 type: String,
//                 required: true
//             }
//         }
//     ]
// });

// module.exports = mongoose.model('ModelAnswer', modelAnswersSchema);


const mongoose = require('mongoose');

const modelAnswerSchema = new mongoose.Schema({
    lessonId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson', // Reference to the Lesson model (if applicable)
        required: true
    },
    answers: [
        {
            _id: {
                type: mongoose.Schema.Types.ObjectId,
                auto: true // Automatically generate a unique _id for each answer
            },
            answerText: {
                type: String,
                required: true
            }
        }
    ]
});

// Create the ModelAnswer model
const ModelAnswer = mongoose.model('ModelAnswer', modelAnswerSchema);

module.exports = ModelAnswer;