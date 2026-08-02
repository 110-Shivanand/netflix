/**
 * Primary API layer - tries backend first, falls back to direct TVMaze API.
 */
import axios from 'axios';
import * as tvmaze from './tvmazeApi';

const BACKEND_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';

const backendClient = axios.create({
  baseURL: BACKEND_BASE,
  timeout: 8000,
});

// Check if backend is available
let backendAvailable = null;

const checkBackend = async () => {
  if (backendAvailable !== null) return backendAvailable;
  try {
    await backendClient.get('/health', { timeout: 2000 });
    backendAvailable = true;
  } catch {
    backendAvailable = false;
  }
  return backendAvailable;
};

// Helper: try backend, fall back to tvmaze direct
const withFallback = async (backendFn, fallbackFn) => {
  const available = await checkBackend();
  if (available) {
    try {
      return await backendFn();
    } catch {
      return fallbackFn();
    }
  }
  return fallbackFn();
};

/* ─── Public API ─────────────────────────────────────────── */

export const fetchFeatured = () =>
  withFallback(
    async () => (await backendClient.get('/featured')).data,
    tvmaze.getFeaturedShow
  );

export const fetchTrending = (limit = 20) =>
  withFallback(
    async () => (await backendClient.get(`/shows?category=trending&limit=${limit}`)).data,
    () => tvmaze.getTrendingShows(limit)
  );

export const fetchPopular = (limit = 20) =>
  withFallback(
    async () => (await backendClient.get(`/shows?category=popular&limit=${limit}`)).data,
    async () => {
      const { data } = await axios.get('https://api.tvmaze.com/shows?page=1');
      const rated = data.filter((s) => s.rating?.average).sort((a, b) => b.rating.average - a.rating.average);
      return rated.slice(0, limit).map(tvmaze.parseShow);
    }
  );

export const fetchTopRated = (limit = 20) =>
  withFallback(
    async () => (await backendClient.get(`/shows?category=top_rated&limit=${limit}`)).data,
    async () => {
      const results = [];
      for (let p = 0; p < 3; p++) {
        const { data } = await axios.get(`https://api.tvmaze.com/shows?page=${p}`);
        results.push(...data);
      }
      const rated = results.filter((s) => s.rating?.average).sort((a, b) => b.rating.average - a.rating.average);
      return rated.slice(0, limit).map(tvmaze.parseShow);
    }
  );

export const fetchByGenre = (genre, limit = 20) =>
  withFallback(
    async () => (await backendClient.get(`/shows?genre=${encodeURIComponent(genre)}&limit=${limit}`)).data,
    () => tvmaze.getShowsByGenre(genre, limit)
  );

export const fetchShowDetail = (id) =>
  withFallback(
    async () => (await backendClient.get(`/shows/${id}`)).data,
    async () => {
      const data = await tvmaze.getShow(id);
      const embedded = data._embedded || {};
      const cast = (embedded.cast || []).slice(0, 12).map((item) => {
        const p = item.person || {};
        const c = item.character || {};
        const pImg = p.image || {};
        return {
          id: p.id,
          name: p.name,
          character: c.name,
          image: pImg.medium || pImg.original || null,
        };
      });

      const episodesRaw = embedded.episodes || [];
      const seasonsMap = {};
      episodesRaw.forEach((ep) => {
        const s = ep.season;
        if (!seasonsMap[s]) seasonsMap[s] = [];
        const epImg = ep.image || {};
        seasonsMap[s].push({
          id: ep.id,
          name: ep.name,
          season: ep.season,
          number: ep.number,
          airdate: ep.airdate,
          runtime: ep.runtime,
          image: epImg.medium || epImg.original || null,
          summary: tvmaze.stripHtml(ep.summary),
        });
      });

      const seasons = Object.entries(seasonsMap)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([s, eps]) => ({ season: Number(s), episodes: eps, episode_count: eps.length }));

      const similar = await tvmaze.getSimilarShows(id, 12);

      const img = data.image || {};
      const rating = data.rating || {};
      const network = data.network || data.webChannel || {};

      return {
        id: data.id,
        name: data.name,
        image: img.medium || img.original,
        backdrop: img.original || img.medium,
        rating: rating.average,
        genres: data.genres || [],
        premiered: data.premiered,
        language: data.language,
        status: data.status,
        summary: tvmaze.stripHtml(data.summary),
        runtime: data.averageRuntime || data.runtime,
        network: network.name,
        type: data.type,
        cast,
        seasons,
        similar,
      };
    }
  );

export const searchShows = (query) =>
  withFallback(
    async () => {
      const res = await backendClient.get(`/shows/search?q=${encodeURIComponent(query)}`);
      return res.data.shows || [];
    },
    () => tvmaze.searchShows(query)
  );

export const fetchTrailer = (showId) =>
  withFallback(
    async () => (await backendClient.get(`/shows/${showId}/trailer`)).data,
    async () => ({ show_id: showId, trailer_url: null, video_id: null })
  );

export const fetchSimilar = (showId, limit = 12) =>
  withFallback(
    async () => (await backendClient.get(`/shows/${showId}/similar?limit=${limit}`)).data,
    () => tvmaze.getSimilarShows(showId, limit)
  );
