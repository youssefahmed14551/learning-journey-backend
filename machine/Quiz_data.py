# # from Helpers.splitParaghraph import divide_text_into_paragraphs
# # from Helpers.extractText import extract_text_from_pdf
# # from Helpers.generateQuiz import generate_quiz
# # import sys
# # import json

# # # Get the path to the PDF from command line arguments
# # pdf_path = sys.argv[1]

# # # Extract text from the provided PDF
# # try:
# #     pdf_text = extract_text_from_pdf(pdf_path)
# # except Exception as e:
# #     print(f"Error extracting text from PDF: {e}")
# #     sys.exit(1)  # Exit if text extraction fails

# # # Divide the extracted text into paragraphs
# # paragraphs = divide_text_into_paragraphs(pdf_text)

# # # Generate quiz based on the paragraphs
# # try:
# #     data = generate_quiz(paragraphs)
# #     questions = data[0]
# #     answers = data[1]
# #     choices = data[2]
# # except Exception as e:
# #     print(f"Error generating quiz: {e}")
# #     sys.exit(1)

# # # Prepare the question data to be printed out or logged
# # question_result = []
# # for i in range(len(questions)):
# #     question = {
# #         "questionText": questions[i],
# #         "choices": [{"choiceText": choice} for choice in choices[i]]
# #     }
# #     question_result.append(question)

# # # Convert the questions to JSON format
# # question_data = json.dumps(question_result, indent=4)  # Adding indentation for readability

# # # Prepare the answer data to be printed out or logged
# # answer_result = []
# # for i in range(len(answers)):
# #     answer = {
# #         "answerText": answers[i],
# #     }
# #     answer_result.append(answer)

# # # Convert the answers to JSON format
# # answer_data = json.dumps(answer_result, indent=4)  # Adding indentation for readability

# # # Output the question and answer data
# # print("Generated Questions:")
# # print(question_data)

# # print("\nGenerated Answers:")
# # print(answer_data)



# # from Helpers.splitParaghraph import divide_text_into_paragraphs
# # from Helpers.extractText import extract_text_from_pdf
# # from Helpers.generateQuiz import generate_quiz
# # import sys
# # import json
# # from pymongo import MongoClient
# # from bson.objectid import ObjectId  # For working with MongoDB ObjectIDs

# # def connect_to_mongodb():
# #     client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
# #     db = client["test"]
# #     return db

# # def validate_lesson_id(db, lesson_id):
# #     """
# #     Validates if the lesson_id exists in the 'lessons' collection.
# #     """
# #     lessons_collection = db["lessons"]
# #     try:
# #         lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
# #         if not lesson:
# #             print(f"Error: Lesson with ID '{lesson_id}' does not exist.")
# #             return False
# #         return True
# #     except Exception as e:
# #         print(f"Error validating lesson ID: {e}")
# #         return False

# # def save_quiz_to_db(db, questions, answers, lesson_id):
# #     quizzes_collection = db["quizzes"]
# #     for question in questions:
# #         question["lessonId"] = ObjectId(lesson_id)  # Ensure lessonId is stored as ObjectId
# #         quizzes_collection.insert_one(question)

# #     model_answers_collection = db["modelanswers"]
# #     for answer in answers:
# #         answer["lessonId"] = ObjectId(lesson_id)  # Ensure lessonId is stored as ObjectId
# #         model_answers_collection.insert_one(answer)

# # def main(pdf_path, lesson_id):
# #     db = connect_to_mongodb()

# #     # Validate lesson_id
# #     if not validate_lesson_id(db, lesson_id):
# #         sys.exit(1)

# #     # Extract text from PDF
# #     pdf_text = extract_text_from_pdf(pdf_path)
# #     print("Text extracted from PDF successfully!")

# #     # Divide text into paragraphs
# #     paragraphs = divide_text_into_paragraphs(pdf_text)
# #     print("Text divided into paragraphs successfully!")

# #     # Generate quiz
# #     questions, answers, choices = generate_quiz(paragraphs)
# #     print("Quiz generated successfully!")

# #     # Prepare question data
# #     question_result = []
# #     for i in range(len(questions)):
# #         question = {
# #             "questionText": questions[i],
# #             "choices": [{"choiceText": choice} for choice in choices[i]],
# #             "lessonId": ObjectId(lesson_id)  # Ensure lessonId is stored as ObjectId
# #         }
# #         question_result.append(question)

# #     # Prepare answer data
# #     answer_result = [{"answerText": answer, "lessonId": ObjectId(lesson_id)} for answer in answers]

# #     # Save questions and answers to MongoDB
# #     save_quiz_to_db(db, question_result, answer_result, lesson_id)

# #     # Output the question and answer data
# #     print("Generated Questions:")
# #     print(json.dumps(question_result, indent=4))

# #     print("\nGenerated Answers:")
# #     print(json.dumps(answer_result, indent=4))

# # if __name__ == "__main__":
# #     if len(sys.argv) != 3:
# #         print("Usage: python Quiz_data.py <path_to_pdf> <lesson_id>")
# #         sys.exit(1)

# #     pdf_path = sys.argv[1]
# #     lesson_id = sys.argv[2]

# #     main(pdf_path, lesson_id)



# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # 





# from Helpers.splitParaghraph import divide_text_into_paragraphs
# from Helpers.extractText import extract_text_from_pdf
# from Helpers.generateQuiz import generate_quiz
# import sys
# import json
# from pymongo import MongoClient
# from bson.objectid import ObjectId  # For working with MongoDB ObjectIDs

# def connect_to_mongodb():
#     client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
#     db = client["test"]
#     return db

# def validate_lesson_id(db, lesson_id):
#     """
#     Validates if the lesson_id exists in the 'lessons' collection.
#     """
#     lessons_collection = db["lessons"]
#     try:
#         lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
#         if not lesson:
#             print(f"Error: Lesson with ID '{lesson_id}' does not exist.")
#             return False
#         return True
#     except Exception as e:
#         print(f"Error validating lesson ID: {e}")
#         return False

# def save_quiz_to_db(db, questions, answers, lesson_id):
#     quizzes_collection = db["quizzes"]
#     model_answers_collection = db["modelanswers"]

#     # Save questions to quizzes collection and collect their IDs
#     quiz_ids = []
#     for question in questions:
#         question["lessonId"] = ObjectId(lesson_id)  # Ensure lessonId is stored as ObjectId
#         result = quizzes_collection.insert_one(question)
#         quiz_ids.append(result.inserted_id)  # Store the generated _id of the quiz question

#     # Save answers to modelanswers collection with quizId
#     for i, answer in enumerate(answers):
#         answer_data = {
#             "answerText": answer["answerText"],
#             "lessonId": ObjectId(lesson_id),
#             "quizId": quiz_ids[i]  # Reference the corresponding quiz question _id
#         }
#         model_answers_collection.insert_one(answer_data)

# def main(pdf_path, lesson_id):
#     db = connect_to_mongodb()

#     # Validate lesson_id
#     if not validate_lesson_id(db, lesson_id):
#         sys.exit(1)

#     # Extract text from PDF
#     pdf_text = extract_text_from_pdf(pdf_path)
#     print("Text extracted from PDF successfully!")

#     # Divide text into paragraphs
#     paragraphs = divide_text_into_paragraphs(pdf_text)
#     print("Text divided into paragraphs successfully!")

#     # Generate quiz
#     questions, answers, choices = generate_quiz(paragraphs)
#     print("Quiz generated successfully!")

#     # Prepare question data
#     question_result = []
#     for i in range(len(questions)):
#         question = {
#             "questionText": questions[i],
#             "choices": [{"choiceText": choice} for choice in choices[i]],
#             "lessonId": ObjectId(lesson_id)  # Ensure lessonId is stored as ObjectId
#         }
#         question_result.append(question)

#     # Prepare answer data
#     answer_result = [{"answerText": answer} for answer in answers]

#     # Save questions and answers to MongoDB
#     save_quiz_to_db(db, question_result, answer_result, lesson_id)

#     # Output the question and answer data
#     print("Generated Questions:")
#     print(json.dumps(question_result, indent=4))

#     print("\nGenerated Answers:")
#     print(json.dumps(answer_result, indent=4))

# if __name__ == "__main__":
#     if len(sys.argv) != 3:
#         print("Usage: python Quiz_data.py <path_to_pdf> <lesson_id>")
#         sys.exit(1)

#     pdf_path = sys.argv[1]
#     lesson_id = sys.argv[2]

#     main(pdf_path, lesson_id)



# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # 


# from Helpers.splitParaghraph import divide_text_into_paragraphs
# from Helpers.extractText import extract_text_from_pdf
# from Helpers.generateQuiz import generate_quiz
# import sys
# import json
# from pymongo import MongoClient
# from bson.objectid import ObjectId  # For working with MongoDB ObjectIDs

# def connect_to_mongodb():
#     """
#     Connects to the MongoDB database.
#     """
#     client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
#     db = client["test"]
#     return db

# def validate_lesson_id(db, lesson_id):
#     """
#     Validates if the lesson_id exists in the 'lessons' collection.
#     """
#     lessons_collection = db["lessons"]
#     try:
#         lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
#         if not lesson:
#             print(f"Error: Lesson with ID '{lesson_id}' does not exist.")
#             return False
#         return True
#     except Exception as e:
#         print(f"Error validating lesson ID: {e}")
#         return False

# def save_quiz_to_db(db, questions, answers, lesson_id):
#     """
#     Saves questions and answers to the MongoDB database under a single quizId.
#     """
#     quizzes_collection = db["quizzes"]
#     model_answers_collection = db["modelanswers"]

#     # Create a single quiz entry
#     quiz_data = {
#         "lessonId": ObjectId(lesson_id),
#         "questions": questions  # Store all questions under this quiz
#     }
#     quiz_result = quizzes_collection.insert_one(quiz_data)
#     quiz_id = quiz_result.inserted_id  # Get the generated quizId

#     # Save answers with the same quizId
#     for answer in answers:
#         answer_data = {
#             "answerText": answer["answerText"],
#             "lessonId": ObjectId(lesson_id),
#             "quizId": quiz_id  # Reference the same quizId
#         }
#         model_answers_collection.insert_one(answer_data)

# def main(pdf_path, lesson_id):
#     """
#     Main function to extract text from a PDF, generate quiz questions, and save them to the database.
#     """
#     db = connect_to_mongodb()

#     # Validate lesson_id
#     if not validate_lesson_id(db, lesson_id):
#         sys.exit(1)

#     # Extract text from PDF
#     try:
#         pdf_text = extract_text_from_pdf(pdf_path)
#         print("Text extracted from PDF successfully!")
#     except Exception as e:
#         print(f"Error extracting text from PDF: {e}")
#         sys.exit(1)

#     # Divide text into paragraphs
#     paragraphs = divide_text_into_paragraphs(pdf_text)
#     print("Text divided into paragraphs successfully!")

#     # Generate quiz (5 unique questions for the lesson)
#     question_result = []
#     answer_result = []

#     # Generate 5 unique questions
#     for _ in range(5):
#         questions, answers, choices = generate_quiz(paragraphs)

#         # Ensure the question is unique
#         if questions[0] not in [q["questionText"] for q in question_result]:
#             question_result.append({
#                 "questionText": questions[0],
#                 "choices": [{"choiceText": choice} for choice in choices[0]]
#             })
#             answer_result.append({"answerText": answers[0]})

#     # Save questions and answers to MongoDB under a single quizId
#     save_quiz_to_db(db, question_result, answer_result, lesson_id)

#     # Output the question and answer data
#     print("Generated Questions:")
#     print(json.dumps(question_result, indent=4))

#     print("\nGenerated Answers:")
#     print(json.dumps(answer_result, indent=4))

# if __name__ == "__main__":
#     if len(sys.argv) != 3:
#         print("Usage: python Quiz_data.py <path_to_pdf> <lesson_id>")
#         sys.exit(1)

#     pdf_path = sys.argv[1]
#     lesson_id = sys.argv[2]

#     main(pdf_path, lesson_id)


# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # 




# from Helpers.splitParaghraph import divide_text_into_paragraphs
# from Helpers.extractText import extract_text_from_pdf
# from Helpers.generateQuiz import generate_quiz
# import sys
# import json
# import datetime
# from pymongo import MongoClient
# from bson.objectid import ObjectId

# def connect_to_mongodb():
#     client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
#     db = client["test"]
#     return db

# def validate_lesson_id(db, lesson_id):
#     lessons_collection = db["lessons"]
#     try:
#         lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
#         if not lesson:
#             print(f"Error: Lesson with ID '{lesson_id}' does not exist.")
#             return False
#         return True
#     except Exception as e:
#         print(f"Error validating lesson ID: {e}")
#         return False

# def save_quiz_to_db(db, questions, answers, lesson_id):
#     quizzes_collection = db["quizzes"]
    
#     # Create one quiz document containing all questions
#     quiz_data = {
#         "lessonId": ObjectId(lesson_id),
#         "questions": [],
#         "createdAt": datetime.datetime.now()
#     }

#     # Add all questions to the quiz document
#     for i, question in enumerate(questions):
#         quiz_data["questions"].append({
#             "questionText": question["questionText"],
#             "choices": question["choices"],
#             "correctAnswer": answers[i]["answerText"]
#         })

#     # Insert the complete quiz document
#     quiz_result = quizzes_collection.insert_one(quiz_data)
#     return quiz_result.inserted_id

# def main(pdf_path, lesson_id):
#     try:
#         db = connect_to_mongodb()

#         # Validate lesson_id
#         if not validate_lesson_id(db, lesson_id):
#             sys.exit(1)

#         # Extract text from PDF
#         pdf_text = extract_text_from_pdf(pdf_path)
#         print("Text extracted from PDF successfully!")

#         # Divide text into paragraphs
#         paragraphs = divide_text_into_paragraphs(pdf_text)
#         print(f"Text divided into {len(paragraphs)} paragraphs successfully!")

#         # Generate quiz questions
#         questions, answers, choices = generate_quiz(paragraphs)
        
#         # Ensure we have exactly 5 questions
#         questions = questions[:5]
#         answers = answers[:5]
#         choices = choices[:5]
        
#         # If we got fewer than 5, pad with generic questions
#         while len(questions) < 5:
#             questions.append("What is the main topic of this lesson?")
#             answers.append("The main topic is covered in the material.")
#             choices.append(["Option A", "Option B", "Option C", "Option D"])

#         # Prepare question data
#         question_result = []
#         for i in range(5):  # Exactly 5 questions
#             question = {
#                 "questionText": questions[i],
#                 "choices": [{"choiceText": choice} for choice in choices[i]]
#             }
#             question_result.append(question)

#         # Prepare answer data
#         answer_result = [{"answerText": answers[i]} for i in range(5)]

#         # Save as a single quiz
#         quiz_id = save_quiz_to_db(db, question_result, answer_result, lesson_id)

#         # Print results
#         print(f"\nGenerated Quiz (ID: {quiz_id}):")
#         for i, q in enumerate(question_result, 1):
#             print(f"\nQuestion {i}: {q['questionText']}")
#             for j, choice in enumerate(q['choices'], 1):
#                 print(f"  {j}. {choice['choiceText']}")
#             print(f"Correct Answer: {answer_result[i-1]['answerText']}")

#     except Exception as e:
#         print(f"Error: {e}")
#         sys.exit(1)

# if __name__ == "__main__":
#     if len(sys.argv) != 3:
#         print("Usage: python Quiz_data.py <path_to_pdf> <lesson_id>")
#         sys.exit(1)

#     pdf_path = sys.argv[1]
#     lesson_id = sys.argv[2]

#     main(pdf_path, lesson_id)













from Helpers.splitParaghraph import divide_text_into_paragraphs
from Helpers.extractText import extract_text_from_pdf
from Helpers.generateQuiz import generate_quiz
import sys
import datetime
from pymongo import MongoClient
from bson.objectid import ObjectId

def connect_to_mongodb():
    client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
    db = client["test"]
    return db

def validate_lesson_id(db, lesson_id):
    lessons_collection = db["lessons"]
    try:
        lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
        if not lesson:
            print(f"Error: Lesson with ID '{lesson_id}' does not exist.")
            return False
        return True
    except Exception as e:
        print(f"Error validating lesson ID: {e}")
        return False

def save_quiz_to_db(db, questions, answers, choices, lesson_id, lesson_name, deadline):
    with db.client.start_session() as session:
        try:
            with session.start_transaction():
                quizzes_collection = db["quizzes"]
                
                # Prepare questions array with the exact structure
                prepared_questions = []
                for i, (question_text, answer, choice_list) in enumerate(zip(questions, answers, choices)):
                    # Prepare options
                    options = []
                    for choice_text in choice_list:
                        options.append({
                            "choiceText": choice_text,
                            "_id": ObjectId()
                        })
                    
                    # Ensure answer is in options
                    if answer not in [opt["choiceText"] for opt in options]:
                        options.append({
                            "choiceText": answer,
                            "_id": ObjectId()
                        })
                    
                    # Create question object
                    question_obj = {
                        "questionText": question_text,
                        "options": options,
                        "correctAnswer": answer,
                        "scorePercentage": 1,  # Initialize to 1 (100%)
                        "timesAnswered": 0,     # Initialize to 0
                        "_id": ObjectId()
                    }
                    prepared_questions.append(question_obj)
                
                # Create the complete quiz document
                quiz_doc = {
                    "_id": ObjectId(),
                    "lessonName": lesson_name,
                    "lessonId": ObjectId(lesson_id),
                    "deadline": deadline,
                    "questions": prepared_questions,
                    "__v": 0
                }
                
                # Insert the quiz
                quizzes_collection.insert_one(quiz_doc, session=session)
                print(f"Quiz saved successfully with ID: {quiz_doc['_id']}")
                return quiz_doc['_id']

        except Exception as e:
            print(f"Database error: {str(e)}")
            if session.in_transaction:
                session.abort_transaction()
            raise

def main(pdf_path, lesson_id, lesson_name, deadline_str):
    try:
        db = connect_to_mongodb()

        # Validate lesson_id
        if not validate_lesson_id(db, lesson_id):
            sys.exit(1)

        # Parse deadline
        deadline = datetime.datetime.strptime(deadline_str, "%Y-%m-%dT%H:%M:%S.%f%z")

        # Extract text from PDF
        pdf_text = extract_text_from_pdf(pdf_path)
        print("Text extracted from PDF successfully!")

        # Divide text into paragraphs
        paragraphs = divide_text_into_paragraphs(pdf_text)
        print(f"Text divided into {len(paragraphs)} paragraphs successfully!")

        # Generate quiz questions
        questions, answers, choices = generate_quiz(paragraphs)
        
        # Ensure we have exactly 3 questions (as in your example)
        questions = questions[:3]
        answers = answers[:3]
        choices = choices[:3]
        
        # If we got fewer than 3, pad with generic questions
        while len(questions) < 3:
            generic_question = "What is the main topic of this lesson?"
            generic_answer = "The main topic is covered in the material."
            generic_choices = ["Option A", "Option B", "Option C"]
            
            questions.append(generic_question)
            answers.append(generic_answer)
            choices.append(generic_choices)

        # Save to database
        quiz_id = save_quiz_to_db(
            db, questions, answers, choices, 
            lesson_id, lesson_name, deadline
        )

        # Print results
        print(f"\nGenerated Quiz (ID: {quiz_id}):")
        quiz_data = db["quizzes"].find_one({"_id": quiz_id})
        
        print(f"\nQuiz Overview:")
        print(f"Lesson Name: {quiz_data['lessonName']}")
        print(f"Lesson ID: {quiz_data['lessonId']}")
        print(f"Deadline: {quiz_data['deadline']}")
        
        for i, q in enumerate(quiz_data['questions'], 1):
            print(f"\nQuestion {i}: {q['questionText']}")
            print(f"Correct Answer: {q['correctAnswer']}")
            print(f"Score Percentage: {q['scorePercentage']}")
            print(f"Times Answered: {q['timesAnswered']}")
            for opt in q['options']:
                print(f"  - {opt['choiceText']} (ID: {opt['_id']})")

    except Exception as e:
        print(f"Error: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) != 5:
        print("Usage: python Quiz_data.py <path_to_pdf> <lesson_id> <lesson_name> <deadline>")
        print("Example: python Quiz_data.py lesson.pdf 507f1f77bcf86cd799439011 'CC' '2025-02-21T18:04:26.876+00:00'")
        sys.exit(1)

    pdf_path = sys.argv[1]
    lesson_id = sys.argv[2]
    lesson_name = sys.argv[3]
    deadline_str = sys.argv[4]

    main(pdf_path, lesson_id, lesson_name, deadline_str)













