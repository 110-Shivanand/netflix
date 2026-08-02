from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    youtube_api_key: str = ""
    tvmaze_base_url: str = "https://api.tvmaze.com"
    cache_ttl: int = 300

    class Config:
        env_file = ".env"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
