from pydantic import BaseModel
from typing import Optional, List


class ShowSummary(BaseModel):
    id: int
    name: str
    image: Optional[str] = None
    backdrop: Optional[str] = None
    rating: Optional[float] = None
    genres: List[str] = []
    premiered: Optional[str] = None
    language: Optional[str] = None
    status: Optional[str] = None
    summary: Optional[str] = None
    type: Optional[str] = None
    network: Optional[str] = None


class CastMember(BaseModel):
    id: int
    name: str
    character: str
    image: Optional[str] = None


class Episode(BaseModel):
    id: int
    name: str
    season: int
    number: Optional[int] = None
    airdate: Optional[str] = None
    runtime: Optional[int] = None
    image: Optional[str] = None
    summary: Optional[str] = None


class Season(BaseModel):
    season: int
    episodes: List[Episode] = []
    episode_count: int = 0


class ShowDetail(BaseModel):
    id: int
    name: str
    image: Optional[str] = None
    backdrop: Optional[str] = None
    rating: Optional[float] = None
    genres: List[str] = []
    premiered: Optional[str] = None
    language: Optional[str] = None
    status: Optional[str] = None
    summary: Optional[str] = None
    runtime: Optional[int] = None
    network: Optional[str] = None
    type: Optional[str] = None
    cast: List[CastMember] = []
    seasons: List[Season] = []
    trailer_url: Optional[str] = None
    similar: List[ShowSummary] = []


class TrailerInfo(BaseModel):
    show_id: int
    show_name: str
    trailer_url: Optional[str] = None
    video_id: Optional[str] = None


class SearchResult(BaseModel):
    shows: List[ShowSummary] = []
    total: int = 0
