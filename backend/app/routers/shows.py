from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from app.models import ShowSummary, ShowDetail, CastMember, Season, TrailerInfo, SearchResult
from app.services import tvmaze_service, youtube_service

router = APIRouter(prefix="/shows", tags=["shows"])


@router.get("", response_model=List[ShowSummary])
async def get_shows(
    genre: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    limit: int = Query(20, le=50),
):
    """Get shows, optionally filtered by genre or category."""
    if genre:
        return await tvmaze_service.get_shows_by_genre(genre, limit)
    if category == "trending":
        return await tvmaze_service.get_trending_shows(limit)
    if category == "popular":
        return await tvmaze_service.get_popular_shows(limit)
    if category == "top_rated":
        return await tvmaze_service.get_top_rated_shows(limit)
    return await tvmaze_service.get_trending_shows(limit)


@router.get("/search", response_model=SearchResult)
async def search_shows(q: str = Query(..., min_length=1)):
    """Search shows by query."""
    shows = await tvmaze_service.search_shows(q)
    return SearchResult(shows=shows, total=len(shows))


@router.get("/featured", response_model=ShowSummary)
async def get_featured():
    """Get featured show for hero banner."""
    show = await tvmaze_service.get_featured_show()
    if not show:
        raise HTTPException(status_code=404, detail="Featured show not found")
    return show


@router.get("/{show_id}", response_model=ShowDetail)
async def get_show(show_id: int):
    """Get full show details."""
    show = await tvmaze_service.get_show_detail(show_id)
    if not show:
        raise HTTPException(status_code=404, detail=f"Show {show_id} not found")
    return show


@router.get("/{show_id}/cast", response_model=List[CastMember])
async def get_show_cast(show_id: int):
    """Get cast members for a show."""
    return await tvmaze_service.get_show_cast(show_id)


@router.get("/{show_id}/episodes", response_model=List[Season])
async def get_show_episodes(show_id: int):
    """Get episodes grouped by season."""
    return await tvmaze_service.get_show_episodes(show_id)


@router.get("/{show_id}/trailer", response_model=TrailerInfo)
async def get_show_trailer(show_id: int):
    """Get YouTube trailer for a show."""
    show = await tvmaze_service.get_featured_show()
    # We need the show name to search YouTube
    async with __import__("httpx").AsyncClient() as client:
        try:
            resp = await client.get(f"https://api.tvmaze.com/shows/{show_id}", timeout=8.0)
            show_data = resp.json()
            show_name = show_data.get("name", "")
        except Exception:
            raise HTTPException(status_code=404, detail="Show not found")

    video_id = await youtube_service.get_trailer(show_name)
    trailer_url = f"https://www.youtube.com/watch?v={video_id}" if video_id else None

    return TrailerInfo(
        show_id=show_id,
        show_name=show_name,
        trailer_url=trailer_url,
        video_id=video_id,
    )


@router.get("/{show_id}/similar", response_model=List[ShowSummary])
async def get_similar_shows(show_id: int, limit: int = Query(12, le=20)):
    """Get similar shows."""
    return await tvmaze_service.get_similar_shows(show_id, limit)
