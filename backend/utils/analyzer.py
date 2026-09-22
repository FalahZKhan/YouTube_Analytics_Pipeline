from os import getenv
from dotenv import load_dotenv
import requests

load_dotenv()

HF_API_URL = 'https://router.huggingface.co/v1/chat/completions'
HF_API_KEY = getenv('HF_API_KEY')

def get_ai_analysis(videos_data):
    """
    Takes comparison data and returns AI insights
    
    videos_data: list of dicts with video metrics
    returns: string with analysis
    """
    
    # Format data for prompt
    formatted_data = "\n".join([
        f"Video {i+1}: {v.get('title', 'Unknown')}\n"
        f"  - Views: {v.get('views', 0)}\n"
        f"  - Likes: {v.get('likes', 0)}\n"
        f"  - Comments: {v.get('comments', 0)}\n"
        f"  - Duration: {v.get('duration', 0)}s\n"
        f"  - Tags: {v.get('tags_count', 0)}\n"
        f"  - Engagement Rate: {v.get('engagement_rate', 0)}%\n"
        f"  - Category: {v.get('category', 'Unknown')}\n"
        for i, v in enumerate(videos_data)
    ])
    
    system_prompt = """You are a YouTube analytics expert. Analyze these video comparisons 
and explain why the best performer succeeded. Focus on:
- Views and engagement differences
- Duration strategy impact
- Tags and optimization
- Channel subscriber influence

Be specific, actionable, and concise (max 200 words)."""
    
    try:
        response = requests.post(
            HF_API_URL,
            headers={
                'Authorization': f'Bearer {HF_API_KEY}',
                'Content-Type': 'application/json'
            },
            json={
                "model": "mistralai/Mistral-7B-Instruct-v0.2:featherless-ai",
                "messages": [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Analyze this data:\n\n{formatted_data}"}
                ],
                "max_tokens": 300,
                "temperature": 0.7
            },
            timeout=10
        )
        
        response.raise_for_status()  # Raise error if status != 200
        
        data = response.json()
        analysis = data['choices'][0]['message']['content']
        return analysis
        
    except requests.exceptions.Timeout:
        return "Analysis timed out. Try again."
    except requests.exceptions.RequestException as e:
        return f"Error analyzing videos: {str(e)}"
    except (KeyError, IndexError):
        return "Error parsing AI response. Try again."