from googleapiclient.discovery import build
import re
import pandas as pd
from os import getenv
from dotenv import load_dotenv  # ← Add this
import requests
import redis 

load_dotenv()  # ← Add this

YOUTUBE_API_KEY = getenv('YOUTUBE_API_KEY')
youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)

redis_client = redis.Redis(
    host=getenv('REDIS_HOST', 'localhost'),
    port=int(getenv('REDIS_PORT', 6379)),
    db=0,
    decode_responses=True  # Returns strings, not bytes
)

CACHE_EXPIRY = 30 * 24 * 60 * 60  # 30 days in seconds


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

def extract_all_features(url):
    """Extract all features from YouTube URL"""
    try:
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
        
        # Extract views
        views = int(video['statistics'].get('viewCount', 0))
        likes = int(video['statistics'].get('likeCount', 0))
        comments = int(video['statistics'].get('commentCount', 0))
        
        # Calculate engagement rate
        engagement_rate = ((likes + comments) / views * 100) if views > 0 else 0

        channel_id = video['snippet']['channelId']
        response = requests.get(f"https://www.googleapis.com/youtube/v3/channels?part=statistics&id={channel_id}&key={YOUTUBE_API_KEY}")
        channel_data = response.json()
        subscription_count = int(channel_data['items'][0]['statistics'].get('subscriberCount', 0)) if 'items' in channel_data and channel_data['items'] else 0      
        return {
            'duration_sec': duration_sec,
            'tags_count': tags_count,
            'views': views,
            'title': video['snippet']['title'],
            'subscription_count': subscription_count,
            'channel_title': video['snippet']['channelTitle'],
            'published_at': video['snippet']['publishedAt'],
            'likes': likes,
            'comments': comments,
            'engagement_rate': engagement_rate,
            'category': get_category_name(video['snippet']['categoryId']),
        }
    except Exception as e:
        print(f"Error extracting features from {url}: {str(e)}")
        return None
    
def get_category_name(category_id):
    """Convert YouTube category ID to name with Redis caching"""
    
    cache_key = f"yt_category:{category_id}"
    
    # Try Redis first
    try:
        cached = redis_client.get(cache_key)
        if cached:
            return cached
    except redis.ConnectionError:
        print("Redis unavailable, falling back to API")
    
    # Not in cache, fetch from API
    try:
        request = youtube.videoCategories().list(
            part="snippet",
            id=category_id,
            hl="en"
        )
        response = request.execute()
        
        if response['items']:
            category_name = response['items'][0]['snippet']['title']
        else:
            category_name = 'Unknown'
        
        # Store in Redis
        try:
            redis_client.setex(cache_key, CACHE_EXPIRY, category_name)
        except redis.ConnectionError:
            pass  # Redis is down, continue anyway
        
        return category_name
    
    except Exception as e:
        print(f"Error fetching category {category_id}: {str(e)}")
        return 'Unknown'