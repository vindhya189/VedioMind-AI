from youtube_transcript_api import YouTubeTranscriptApi


def get_transcript(video_id):
    api = YouTubeTranscriptApi()

    for lang in [["en"], ["en-US"], ["te"]]:
        try:
            transcript = api.fetch(video_id, languages=lang)

            text = " ".join([item.text for item in transcript])

            return {
                "success": True,
                "language": lang[0],
                "transcript": text
            }
        except:
            continue

    return {
        "success": False,
        "error": "Transcript not available."
    }