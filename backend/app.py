from fastapi.responses import FileResponse
from utils.pdf_generator import generate_pdf
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import traceback


from database.db import engine
from database.models import Base

from services.youtube import get_video_details
from services.transcript import get_transcript
from ai.summarizer import generate_summary

app = FastAPI(title="VideoMind AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)
history = []
videos =[]
class VideoRequest(BaseModel):
    url: str
    language: str = "English"


@app.get("/")
def home():
    return {
        "status": "success",

        "message": "VideoMind AI Backend Running 🚀"
    }

@app.get("/history")
def get_history():
    return history
@app.get("/videos")
def get_videos():
    return videos
@app.delete("/videos/{video_id}")
def delete_video(video_id: int):
    global videos
    videos = [v for v in videos if v["id"] != video_id]
    return {"success": True}


import traceback

@app.post("/analyze")
def analyze_video(request: VideoRequest):
    try:
        print("STEP 1")

        video = get_video_details(request.url)
        print("STEP 2:", video)

        transcript = get_transcript(video["video_id"])
        print("STEP 3:", transcript)

        if transcript["success"]:
            text = transcript["transcript"]
        else:
            text = f"""
Video Title:
{video['title']}

Description:
{video.get('description', 'No description')}
"""

        print("STEP 4")

        summary = generate_summary(text, request.language)

        print("STEP 5")
        videos.append({
        "id": len(videos) + 1,
        "title": video["title"],
        "thumbnail": video["thumbnail"],
        "language": request.language,
        "date": datetime.now().strftime("%d-%m-%Y"),
        "summary": summary,
        "url": request.url
        })
        history.append({
        "id": len(history) + 1,
        "title": video["title"],
        "thumbnail": video["thumbnail"],
        "language": request.language,
        "date": datetime.now().strftime("%d-%m-%Y"),
        "time": datetime.now().strftime("%I:%M %p"),
        "summary": summary,
        "url": request.url
        })
        pdf_path = generate_pdf(
    {
        **video,
        "language": request.language
    },
    summary
)


        return {
            "success": True,
            "video": video,
            "summary": summary,
            "pdf": pdf_path
        }

    except Exception as e:
        traceback.print_exc()   # <-- important
        return {
            "success": False,
            "error": str(e)
        }
