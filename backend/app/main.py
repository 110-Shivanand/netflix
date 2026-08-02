from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import shows

app = FastAPI(
    title="StreamVault API",
    description="Premium Netflix-Clone backend powered by TVMaze",
    version="1.0.0",
)

# CORS – allow the React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(shows.router)


@app.get("/health")
async def health():
    return {"status": "ok", "service": "StreamVault API"}


@app.get("/featured")
async def featured():
    """Shortcut for featured show at root level."""
    from app.services.tvmaze_service import get_featured_show
    show = await get_featured_show()
    if not show:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Not found")
    return show
