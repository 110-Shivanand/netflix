import httpx
import re
from typing import List, Optional, Dict, Any
from cachetools import TTLCache
from app.models import ShowSummary, ShowDetail, CastMember, Episode, Season

# In-memory cache
_cache: TTLCache = TTLCache(maxsize=500, ttl=300)

TVMAZE_BASE = "https://api.tvmaze.com"


def _clean_html(raw: Optional[str]) -> Optional[str]:
    """Strip HTML tags from TVMaze summary fields."""
    if not raw:
        return None
    return re.sub(r"<[^>]+>", "", raw).strip()


def _parse_show(show_data: Dict[str, Any]) -> ShowSummary:
    """Convert raw TVMaze show dict to ShowSummary."""
    img = show_data.get("image") or {}
    rating_obj = show_data.get("rating") or {}
    network_obj = show_data.get("network") or show_data.get("webChannel") or {}

    return ShowSummary(
        id=show_data["id"],
        name=show_data.get("name", "Unknown"),
        image=img.get("medium") or img.get("original"),
        backdrop=img.get("original") or img.get("medium"),
        rating=rating_obj.get("average"),
        genres=show_data.get("genres", []),
        premiered=show_data.get("premiered"),
        language=show_data.get("language"),
        status=show_data.get("status"),
        summary=_clean_html(show_data.get("summary")),
        type=show_data.get("type"),
        network=network_obj.get("name"),
    )


async def _fetch(url: str, client: httpx.AsyncClient) -> Any:
    """Fetch with caching."""
    if url in _cache:
        return _cache[url]
    response = await client.get(url, timeout=10.0)
    response.raise_for_status()
    data = response.json()
    _cache[url] = data
    return data


async def get_shows_by_genre(genre: str, limit: int = 20) -> List[ShowSummary]:
    """Fetch shows filtered by genre using TVMaze schedule or search."""
    async with httpx.AsyncClient() as client:
        try:
            # Use show index with genre filter (search approach)
            url = f"{TVMAZE_BASE}/shows?page=0"
            all_shows = await _fetch(url, client)
            genre_lower = genre.lower()
            filtered = [
                _parse_show(s)
                for s in all_shows
                if genre_lower in [g.lower() for g in (s.get("genres") or [])]
            ]
            # Fallback: return top shows if no genre match
            if not filtered:
                url2 = f"{TVMAZE_BASE}/shows?page=1"
                page2 = await _fetch(url2, client)
                filtered = [_parse_show(s) for s in page2[:limit]]
            return filtered[:limit]
        except Exception:
            return []


async def get_trending_shows(limit: int = 20) -> List[ShowSummary]:
    """Get popular/trending shows."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/shows?page=0"
            shows = await _fetch(url, client)
            # Sort by rating descending
            rated = [s for s in shows if (s.get("rating") or {}).get("average")]
            rated.sort(key=lambda s: s["rating"]["average"], reverse=True)
            return [_parse_show(s) for s in rated[:limit]]
        except Exception:
            return []


async def get_popular_shows(limit: int = 20) -> List[ShowSummary]:
    """Get shows from page 1 sorted by rating."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/shows?page=1"
            shows = await _fetch(url, client)
            rated = [s for s in shows if (s.get("rating") or {}).get("average")]
            rated.sort(key=lambda s: s["rating"]["average"], reverse=True)
            return [_parse_show(s) for s in rated[:limit]]
        except Exception:
            return []


async def get_top_rated_shows(limit: int = 20) -> List[ShowSummary]:
    """Get top rated shows across multiple pages."""
    async with httpx.AsyncClient() as client:
        try:
            all_shows = []
            for page in range(3):
                url = f"{TVMAZE_BASE}/shows?page={page}"
                shows = await _fetch(url, client)
                all_shows.extend(shows)
            rated = [s for s in all_shows if (s.get("rating") or {}).get("average")]
            rated.sort(key=lambda s: s["rating"]["average"], reverse=True)
            return [_parse_show(s) for s in rated[:limit]]
        except Exception:
            return []


async def search_shows(query: str) -> List[ShowSummary]:
    """Search shows by query string."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/search/shows?q={httpx.QueryParams({'q': query})}"
            # Build URL manually to avoid double encoding
            encoded_q = query.replace(" ", "+")
            url = f"{TVMAZE_BASE}/search/shows?q={encoded_q}"
            results = await _fetch(url, client)
            return [_parse_show(r["show"]) for r in results if "show" in r]
        except Exception:
            return []


async def get_show_detail(show_id: int) -> Optional[ShowDetail]:
    """Get full show details."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/shows/{show_id}?embed[]=cast&embed[]=episodes"
            data = await _fetch(url, client)

            img = data.get("image") or {}
            rating_obj = data.get("rating") or {}
            network_obj = data.get("network") or data.get("webChannel") or {}

            # Parse cast
            cast_list: List[CastMember] = []
            embedded = data.get("_embedded") or {}
            for item in (embedded.get("cast") or []):
                person = item.get("person") or {}
                char = item.get("character") or {}
                p_img = person.get("image") or {}
                cast_list.append(CastMember(
                    id=person.get("id", 0),
                    name=person.get("name", "Unknown"),
                    character=char.get("name", "Unknown"),
                    image=p_img.get("medium") or p_img.get("original"),
                ))

            # Parse episodes grouped by season
            episodes_raw = embedded.get("episodes") or []
            seasons_dict: Dict[int, List[Episode]] = {}
            for ep in episodes_raw:
                ep_img = ep.get("image") or {}
                episode = Episode(
                    id=ep.get("id", 0),
                    name=ep.get("name", ""),
                    season=ep.get("season", 1),
                    number=ep.get("number"),
                    airdate=ep.get("airdate"),
                    runtime=ep.get("runtime"),
                    image=ep_img.get("medium") or ep_img.get("original"),
                    summary=_clean_html(ep.get("summary")),
                )
                s_num = ep.get("season", 1)
                seasons_dict.setdefault(s_num, []).append(episode)

            seasons = [
                Season(season=s, episodes=eps, episode_count=len(eps))
                for s, eps in sorted(seasons_dict.items())
            ]

            # Fetch similar shows
            similar = await get_similar_shows(show_id)

            return ShowDetail(
                id=data["id"],
                name=data.get("name", "Unknown"),
                image=img.get("medium") or img.get("original"),
                backdrop=img.get("original") or img.get("medium"),
                rating=rating_obj.get("average"),
                genres=data.get("genres", []),
                premiered=data.get("premiered"),
                language=data.get("language"),
                status=data.get("status"),
                summary=_clean_html(data.get("summary")),
                runtime=data.get("averageRuntime") or data.get("runtime"),
                network=network_obj.get("name"),
                type=data.get("type"),
                cast=cast_list[:12],
                seasons=seasons,
                similar=similar[:12],
            )
        except Exception as e:
            print(f"Error fetching show {show_id}: {e}")
            return None


async def get_show_cast(show_id: int) -> List[CastMember]:
    """Get cast for a show."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/shows/{show_id}/cast"
            cast_data = await _fetch(url, client)
            result = []
            for item in cast_data:
                person = item.get("person") or {}
                char = item.get("character") or {}
                p_img = person.get("image") or {}
                result.append(CastMember(
                    id=person.get("id", 0),
                    name=person.get("name", "Unknown"),
                    character=char.get("name", "Unknown"),
                    image=p_img.get("medium") or p_img.get("original"),
                ))
            return result[:12]
        except Exception:
            return []


async def get_show_episodes(show_id: int) -> List[Season]:
    """Get all episodes grouped by season."""
    async with httpx.AsyncClient() as client:
        try:
            url = f"{TVMAZE_BASE}/shows/{show_id}/episodes"
            episodes_raw = await _fetch(url, client)
            seasons_dict: Dict[int, List[Episode]] = {}
            for ep in episodes_raw:
                ep_img = ep.get("image") or {}
                episode = Episode(
                    id=ep.get("id", 0),
                    name=ep.get("name", ""),
                    season=ep.get("season", 1),
                    number=ep.get("number"),
                    airdate=ep.get("airdate"),
                    runtime=ep.get("runtime"),
                    image=ep_img.get("medium") or ep_img.get("original"),
                    summary=_clean_html(ep.get("summary")),
                )
                s_num = ep.get("season", 1)
                seasons_dict.setdefault(s_num, []).append(episode)
            return [
                Season(season=s, episodes=eps, episode_count=len(eps))
                for s, eps in sorted(seasons_dict.items())
            ]
        except Exception:
            return []


async def get_similar_shows(show_id: int, limit: int = 12) -> List[ShowSummary]:
    """Find similar shows based on genres of the given show."""
    async with httpx.AsyncClient() as client:
        try:
            # First get the show's genres
            url = f"{TVMAZE_BASE}/shows/{show_id}"
            show_data = await _fetch(url, client)
            genres = show_data.get("genres", [])

            if not genres:
                # Fallback: return trending
                return await get_trending_shows(limit)

            # Search for shows with the first genre
            genre = genres[0]
            results = await get_shows_by_genre(genre, limit + 1)
            # Exclude the current show
            return [s for s in results if s.id != show_id][:limit]
        except Exception:
            return []


async def get_featured_show() -> Optional[ShowDetail]:
    """Get a featured show for the hero banner."""
    async with httpx.AsyncClient() as client:
        try:
            # Pick a well-rated show as featured
            url = f"{TVMAZE_BASE}/shows/82"  # Game of Thrones
            data = await _fetch(url, client)
            img = data.get("image") or {}
            rating_obj = data.get("rating") or {}
            network_obj = data.get("network") or data.get("webChannel") or {}

            return ShowSummary(
                id=data["id"],
                name=data.get("name", ""),
                image=img.get("original") or img.get("medium"),
                backdrop=img.get("original") or img.get("medium"),
                rating=rating_obj.get("average"),
                genres=data.get("genres", []),
                premiered=data.get("premiered"),
                language=data.get("language"),
                status=data.get("status"),
                summary=_clean_html(data.get("summary")),
                type=data.get("type"),
                network=network_obj.get("name"),
            )
        except Exception:
            return None
