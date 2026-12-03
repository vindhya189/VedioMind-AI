import re
import yt_dlp
from datetime import datetime


def extract_video_id(url):
    patterns = [
        r"v=([a-zA-Z0-9_-]{11})",
        r"youtu\.be/([a-zA-Z0-9_-]{11})",
        r"shorts/([a-zA-Z0-9_-]{11})",
    ]

    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)

    return None


def get_video_details(url):
    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
        "extractor_retries": 3,
        "retries": 3,
        "socket_timeout": 30,
        "cachedir": False,
        "extractor_args": {
            "youtube": {
                "player_client": ["android", "web"]
            }
        }
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)

    publish_date = info.get("upload_date")
    if publish_date:
        publish_date = datetime.strptime(
            publish_date, "%Y%m%d"
        ).strftime("%d-%m-%Y")
    else:
        publish_date = "Unknown"

    duration = info.get("duration", 0)
    hours = duration // 3600
    minutes = (duration % 3600) // 60
    seconds = duration % 60

    if hours > 0:
        duration = f"{hours}:{minutes:02d}:{seconds:02d}"
    else:
        duration = f"{minutes}:{seconds:02d}"

    return {
        "title": info.get("title"),
        "description": info.get("description"),
        "author": info.get("uploader"),
        "length": duration,
        "thumbnail": info.get("thumbnail"),
        "views": f"{info.get('view_count', 0):,}",
        "publish_date": publish_date,
        "video_id": extract_video_id(url),
    }