# from Helpers.appendChoices import append_element_at_index
# from Helpers.removeDuplicates import remove_duplicates
# from transformers import ( AutoTokenizer, AutoModelForSeq2SeqLM) # type: ignore

# tokenizer = AutoTokenizer.from_pretrained("potsawee/t5-large-generation-squad-QuestionAnswer")
# model = AutoModelForSeq2SeqLM.from_pretrained("potsawee/t5-large-generation-squad-QuestionAnswer")
# tokenizerD = AutoTokenizer.from_pretrained("potsawee/t5-large-generation-race-Distractor")
# modelD = AutoModelForSeq2SeqLM.from_pretrained("potsawee/t5-large-generation-race-Distractor")

# def generate_quiz(paragraphs):
#   questions = []
#   answers = []
#   choices = []
#   for paragraph in paragraphs :
#     inputs = tokenizer(paragraph, return_tensors="pt")
#     outputs = model.generate(**inputs, max_length=100)
#     question_answer = tokenizer.decode(outputs[0], skip_special_tokens=False)
#     question_answer = question_answer.replace(tokenizer.pad_token, "").replace(tokenizer.eos_token, "")
#     question, answer = question_answer.split(tokenizer.sep_token)
#     question = question.strip()
#     answer = answer.strip()

#     input_text = " ".join([question, tokenizerD.sep_token, answer, tokenizerD.sep_token, paragraph])
#     inputs = tokenizerD(input_text, return_tensors="pt")
#     outputs = modelD.generate(**inputs, max_new_tokens=128)
#     distractors = tokenizerD.decode(outputs[0], skip_special_tokens=False)
#     distractors = distractors.replace(tokenizerD.pad_token, "").replace(tokenizerD.eos_token, "")
#     distractors = [y.strip() for y in distractors.split(tokenizerD.sep_token)]

#     distractors = append_element_at_index(distractors, answer)
#     distractors=remove_duplicates(distractors)
#     questions.append(question)
#     answers.append(answer)
#     choices.append(distractors)

#   return questions, answers, choices








from Helpers.appendChoices import append_element_at_index
from Helpers.removeDuplicates import remove_duplicates
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

def generate_quiz(paragraphs):
    # Load models and tokenizers
    tokenizer = AutoTokenizer.from_pretrained("potsawee/t5-large-generation-squad-QuestionAnswer")
    model = AutoModelForSeq2SeqLM.from_pretrained("potsawee/t5-large-generation-squad-QuestionAnswer")
    tokenizerD = AutoTokenizer.from_pretrained("potsawee/t5-large-generation-race-Distractor")
    modelD = AutoModelForSeq2SeqLM.from_pretrained("potsawee/t5-large-generation-race-Distractor")

    questions = []
    answers = []
    choices = []

    for paragraph in paragraphs:
        # Skip empty paragraphs
        if not paragraph.strip():
            continue
            
        # Generate question and answer
        inputs = tokenizer(paragraph, return_tensors="pt")
        outputs = model.generate(**inputs, max_length=100)
        question_answer = tokenizer.decode(outputs[0], skip_special_tokens=False)
        question_answer = question_answer.replace(tokenizer.pad_token, "").replace(tokenizer.eos_token, "")
        
        # Split question and answer
        parts = question_answer.split(tokenizer.sep_token)
        if len(parts) < 2:
            continue
            
        question = parts[0].strip()
        answer = parts[1].strip()

        # Generate distractors
        input_text = " ".join([question, tokenizerD.sep_token, answer, tokenizerD.sep_token, paragraph])
        inputs = tokenizerD(input_text, return_tensors="pt")
        outputs = modelD.generate(**inputs, max_new_tokens=128)
        distractors = tokenizerD.decode(outputs[0], skip_special_tokens=False)
        distractors = distractors.replace(tokenizerD.pad_token, "").replace(tokenizerD.eos_token, "")
        distractors = [y.strip() for y in distractors.split(tokenizerD.sep_token) if y.strip()]

        # Ensure we have at least 3 choices (1 correct + 2 distractors)
        if len(distractors) < 2:
            distractors.extend(["Incorrect option 1", "Incorrect option 2"])
            
        # Append correct answer to distractors and remove duplicates
        distractors = append_element_at_index(distractors, answer)
        distractors = remove_duplicates(distractors)

        # Save results
        questions.append(question)
        answers.append(answer)
        choices.append(distractors[:4])  # Keep max 4 choices (including correct answer)

    return questions, answers, choices

if __name__ == "__main__":
    # Test the function (optional)
    paragraphs = [
        "The capital of France is Paris.",
        "Photosynthesis is the process plants use to convert sunlight into energy.",
        "The chemical symbol for gold is Au."
    ]
    questions, answers, choices = generate_quiz(paragraphs)
    print("Generated Questions:")
    print(questions)
    print("\nGenerated Answers:")
    print(answers)
    print("\nGenerated Choices:")
    print(choices)






