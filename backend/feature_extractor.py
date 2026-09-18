from googleapiclient.discovery import build
import re
import pandas as pd
from os import getenv
from dotenv import load_dotenv  # ← Add this


load_dotenv()  # ← Add this

YOUTUBE_API_KEY = getenv('YOUTUBE_API_KEY')
youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)

def extract_youtube_features(url):
    """Extract tags_count and duration_sec from YouTube URL"""
    
    # Extract video ID from URL
    video_id = re.search(r'(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)', url).group(1)
    
    # Get video details from YouTube API
    request = youtube.videos().list(
        part="statistics,snippet,contentDetails",
        id=video_id
    )
    response = request.execute()
    
    if not response['items']:
        return None
    
    video = response['items'][0]
    
    # Extract duration (convert PT format to seconds)
    duration_str = video['contentDetails']['duration']
    pattern = r'PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?'
    match = re.match(pattern, duration_str)
    hours, minutes, seconds = match.groups(0)
    duration_sec = int(hours) * 3600 + int(minutes) * 60 + int(seconds)
    
    # Extract tags count
    tags = video['snippet'].get('tags', [])
    tags_count = len(tags)
    
    return {
        'duration_sec': duration_sec,
        'tags_count': tags_count,
        'title': video['snippet']['title']
    }