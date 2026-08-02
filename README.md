# StreamVault — Premium Netflix Clone

A production-grade streaming platform built with **React 18 + FastAPI**, powered by the **TVMaze API**.

---

## Project Structure

```
net/
├── netflix-ott/        ← React frontend
└── backend/            ← FastAPI backend
```

---

## Quick Start

### 1. Start the Frontend

```bash
cd netflix-ott
npm install       # already done
npm start         # opens http://localhost:3000
```

> The frontend works **standalone** — it calls TVMaze directly if the backend is offline.

---

### 2. Start the Backend (optional)

```bash
cd backend
pip install -r requirements.txt
python run.py     # runs on http://localhost:8000
```

API docs available at: **http://localhost:8000/docs**

---

### 3. YouTube Trailers (optional)

To enable trailer playback:

1. Get a free [YouTube Data API v3](https://console.cloud.google.com/) key
2. Add it to `backend/.env`:
   ```
   YOUTUBE_API_KEY=your_key_here
   ```
3. Add it to `netflix-ott/.env`:
   ```
   REACT_APP_YOUTUBE_API_KEY=your_key_here
   ```

---

## Features

| Feature | Status |
|---------|--------|
| 🎬 Cinematic Hero Banner (auto-rotating carousel) | ✅ |
| 🃏 Netflix-style card hover with expand + actions | ✅ |
| 📜 10 horizontally-scrolling content rows | ✅ |
| 🔍 Instant search with history & trending suggestions | ✅ |
| 📋 My List (localStorage persistent) | ✅ |
| 🎭 Show Detail page (cast, seasons, episodes) | ✅ |
| 🎞️ YouTube trailer player | ✅ |
| 📱 Fully responsive (mobile → 4K) | ✅ |
| ✨ Framer Motion page transitions & animations | ✅ |
| 💀 Shimmer skeleton loaders | ✅ |
| ⚡ TanStack Query caching | ✅ |
| 🔀 Lazy-loaded routes (code splitting) | ✅ |
| 🛡️ React Error Boundary | ✅ |
| 🌐 FastAPI backend with TVMaze + YouTube | ✅ |
| 📦 In-memory API response caching | ✅ |

---

## Tech Stack

**Frontend:** React 18, React Router v6, Framer Motion, TanStack Query, React Icons, React Player, CSS Modules

**Backend:** FastAPI, httpx (async), Pydantic v2, cachetools, TVMaze API, YouTube Data API v3

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero banner + 10 content rows |
| `/show/:id` | Show detail — cast, seasons, trailer, similar |
| `/search` | Search — instant results, history, trending |
| `/my-list` | My saved shows |
| `/tv-shows` | Browse TV shows by genre |
| `/movies` | Browse movies by genre |

---

## Backend API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /shows` | All shows (genre/category filter) |
| `GET /shows/search?q=` | Search shows |
| `GET /shows/featured` | Featured show for hero |
| `GET /shows/{id}` | Full show details |
| `GET /shows/{id}/cast` | Cast members |
| `GET /shows/{id}/episodes` | Episodes by season |
| `GET /shows/{id}/trailer` | YouTube trailer |
| `GET /shows/{id}/similar` | Similar shows |
| `GET /health` | Health check |
