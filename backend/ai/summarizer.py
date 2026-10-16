import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_summary(text, language):
    prompt = f"""
You are an expert YouTube video analyst.

Generate the complete output in {language}.

The response must include:

1. Executive Summary
2. Detailed Notes
3. Key Points
4. Important Facts
5. Interview Questions with Answers
6. Quiz (20 Questions with Answers)
7. Action Items

If the original video is in another language, translate the concepts into {language} naturally.

Content:

{text}
"""

    response = client.models.generate_content(
        model="gemini-flash-latest",
        contents=prompt,
    )

    return response.text