# import sys
# from Helpers.extractText import extract_text_from_pdf
# from Helpers.generateSummary import generate_summary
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

# def update_lesson_summary(db, summary, lesson_id):
#     lessons_collection = db["lessons"]
#     result = lessons_collection.update_one(
#         {"_id": ObjectId(lesson_id)},
#         {"$set": {"summary": summary}}
#     )
#     return result.modified_count > 0

# def main(pdf_path, lesson_id):
#     db = connect_to_mongodb()

#     # Validate lesson_id
#     if not validate_lesson_id(db, lesson_id):
#         sys.exit(1)

#     # Extract text from PDF
#     pdf_text = extract_text_from_pdf(pdf_path)
#     print("Text extracted from PDF successfully!")

#     # Generate summary
#     if len(pdf_text) > 5200:
#         midpoint = len(pdf_text) // 2
#         first_half = pdf_text[:midpoint]
#         second_half = pdf_text[midpoint:]
#         first = generate_summary(str(first_half))
#         second = generate_summary(str(second_half))
#         lesson_summary = first + second
#     else:
#         lesson_summary = generate_summary(str(pdf_text))

#     # Update the lesson document with the generated summary
#     if update_lesson_summary(db, lesson_summary, lesson_id):
#         print("Summary updated in the lesson document successfully!")
#     else:
#         print("Failed to update the lesson document with the summary.")

#     # Output the summary
#     print("Generated Summary:")
#     print(lesson_summary.replace(". ", ".\n"))

# if __name__ == "__main__":
#     if len(sys.argv) != 3:
#         print("Usage: python Summary_data.py <path_to_pdf> <lesson_id>")
#         sys.exit(1)

#     pdf_path = sys.argv[1]
#     lesson_id = sys.argv[2]

#     main(pdf_path, lesson_id)










import sys
import os
from Helpers.extractText import extract_text_from_pdf
from Helpers.generateSummary import generate_summary
from pymongo import MongoClient
from bson.objectid import ObjectId
from fpdf import FPDF

def connect_to_mongodb():
    client = MongoClient("mongodb+srv://tito:1234@demo1.6iwtp.mongodb.net/")
    db = client["test"]
    return db

def validate_lesson_id(db, lesson_id):
    lessons_collection = db["lessons"]
    try:
        lesson = lessons_collection.find_one({"_id": ObjectId(lesson_id)})
        return bool(lesson)
    except Exception as e:
        print(f"Error validating lesson ID: {e}")
        return False

def save_summary_pdf(summary, summary_id):
    # Create summaries directory if it doesn't exist
    os.makedirs("summaries", exist_ok=True)
    
    # Generate PDF with summary ID as filename
    pdf_path = f"summaries/{summary_id}.pdf"
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)
    pdf.multi_cell(0, 10, summary)
    pdf.output(pdf_path)
    return pdf_path

def save_summary_to_db(db, summary, lesson_id, summary_id, pdf_path):
    # Insert into summaries collection
    summaries_collection = db["summaries"]
    summaries_collection.insert_one({
        "_id": summary_id,
        "lessonId": ObjectId(lesson_id),
        "summaryText": summary,
        "pdfPath": pdf_path,
        # "createdAt": datetime.datetime.utcnow()
    })

    # Update lesson document with summary reference
    lessons_collection = db["lessons"]
    lessons_collection.update_one(
        {"_id": ObjectId(lesson_id)},
        {"$set": {"summaryId": summary_id}}
    )

def main(pdf_path, lesson_id):
    db = connect_to_mongodb()

    if not validate_lesson_id(db, lesson_id):
        print(f"Lesson {lesson_id} not found")
        sys.exit(1)

    # Generate summary text
    pdf_text = extract_text_from_pdf(pdf_path)
    if len(pdf_text) > 5200:
        midpoint = len(pdf_text) // 2
        lesson_summary = generate_summary(pdf_text[:midpoint]) + generate_summary(pdf_text[midpoint:])
    else:
        lesson_summary = generate_summary(pdf_text)

    # Create new summary ID
    summary_id = ObjectId()

    # Save PDF and update DB
    pdf_path = save_summary_pdf(lesson_summary, summary_id)
    save_summary_to_db(db, lesson_summary, lesson_id, summary_id, pdf_path)

    print(f"Summary generated with ID: {summary_id}")
    print(f"PDF stored at: {pdf_path}")

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python summary.py <input_pdf> <lesson_id>")
        sys.exit(1)
    
    main(sys.argv[1], sys.argv[2])