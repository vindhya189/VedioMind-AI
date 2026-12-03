import os
import time
from pathlib import Path
from dotenv import load_dotenv
from google import genai

# Load backend/.env reliably
BASE_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BASE_DIR / ".env")

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in backend/.env")

client = genai.Client(api_key=api_key)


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

If the original video is in another language,
translate the concepts into {language} naturally.

Content:

{text}
"""

    max_retries = 3

    for attempt in range(max_retries):
        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
            )

            if not response.text:
                raise Exception("Gemini returned an empty response")

            return response.text

        except Exception as e:

            error_message = str(e)

            is_temporary = (
                "503" in error_message
                or "UNAVAILABLE" in error_message
                or "429" in error_message
                or "RESOURCE_EXHAUSTED" in error_message
            )

            if is_temporary and attempt < max_retries - 1:
                wait_time = 2 ** (attempt + 1)

                print(
                    f"Gemini temporarily unavailable. "
                    f"Retrying in {wait_time} seconds..."
                )

                time.sleep(wait_time)

            else:
                raise Exception(
                    f"Gemini AI failed after {attempt + 1} attempt(s): "
                    f"{error_message}"
                ) from e
