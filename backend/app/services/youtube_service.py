import httpx
from typing import Optional
from cachetools import TTLCache
import os

_cache: TTLCache = TTLCache(maxsize=200, ttl=3600)

YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search"


async def get_trailer(show_name: str) -> Optional[str]:
    """Search YouTube for a show trailer and return the video ID."""
    api_key = os.getenv("YOUTUBE_API_KEY", "")
    if not api_key or api_key == "your_youtube_api_key_here":
        return None

    cache_key = f"trailer_{show_name}"
    if cache_key in _cache:
        return _cache[cache_key]

    async with httpx.AsyncClient() as client:
        try:
            params = {
                "part": "snippet",
                "q": f"{show_name} official trailer",
                "type": "video",
                "maxResults": 1,
                "key": api_key,
            }
            resp = await client.get(YOUTUBE_SEARCH_URL, params=params, timeout=8.0)
            resp.raise_for_status()
            data = resp.json()
            items = data.get("items", [])
            if items:
                video_id = items[0]["id"]["videoId"]
                _cache[cache_key] = video_id
                return video_id
        except Exception as e:
            print(f"YouTube API error for '{show_name}': {e}")
    return None
