from services.youtube import get_video_details
from services.transcript import get_transcript
from ai.summarizer import generate_summary

url = input("Enter YouTube URL: ")

video = get_video_details(url)

print("Video Details:")
print(video)

transcript = get_transcript(video["video_id"])

if transcript["success"]:
    print("\nGenerating Summary...\n")

    summary = generate_summary(transcript["transcript"])

    print(summary)

else:
    print(transcript["error"])