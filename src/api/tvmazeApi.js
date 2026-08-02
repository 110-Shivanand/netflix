/**
 * Direct TVMaze API calls (used as fallback if backend is unavailable)
 */
import axios from 'axios';

const TVMAZE_BASE = 'https://api.tvmaze.com';

const tvmazeClient = axios.create({
  baseURL: TVMAZE_BASE,
  timeout: 10000,
});

export const parseShow = (show) => {
  const img = show.image || {};
  const rating = show.rating || {};
  const network = show.network || show.webChannel || {};
  return {
    id: show.id,
    name: show.name || 'Unknown',
    image: img.medium || img.original || null,
    backdrop: img.original || img.medium || null,
    rating: rating.average || null,
    genres: show.genres || [],
    premiered: show.premiered || null,
    language: show.language || null,
    status: show.status || null,
    summary: stripHtml(show.summary),
    type: show.type || null,
    network: network.name || null,
  };
};

export const stripHtml = (html) => {
  if (!html) return null;
  return html.replace(/<[^>]*>/g, '').trim();
};

export const searchShows = async (query) => {
  const { data } = await tvmazeClient.get(`/search/shows?q=${encodeURIComponent(query)}`);
  return data.map((r) => parseShow(r.show));
};

export const getShow = async (id) => {
  const { data } = await tvmazeClient.get(`/shows/${id}?embed[]=cast&embed[]=episodes`);
  return data;
};

export const getTrendingShows = async (limit = 20) => {
  const { data } = await tvmazeClient.get('/shows?page=0');
  const rated = data.filter((s) => s.rating?.average).sort((a, b) => b.rating.average - a.rating.average);
  return rated.slice(0, limit).map(parseShow);
};

export const getShowsByGenre = async (genre, limit = 20) => {
  const { data } = await tvmazeClient.get('/shows?page=0');
  const filtered = data.filter((s) =>
    (s.genres || []).some((g) => g.toLowerCase() === genre.toLowerCase())
  );
  if (filtered.length < 5) {
    const { data: page1 } = await tvmazeClient.get('/shows?page=1');
    const filtered2 = page1.filter((s) =>
      (s.genres || []).some((g) => g.toLowerCase() === genre.toLowerCase())
    );
    return [...filtered, ...filtered2].slice(0, limit).map(parseShow);
  }
  return filtered.slice(0, limit).map(parseShow);
};

export const getSimilarShows = async (showId, limit = 12) => {
  const showData = await getShow(showId);
  const genres = showData.genres || [];
  if (!genres.length) return getTrendingShows(limit);
  const results = await getShowsByGenre(genres[0], limit + 1);
  return results.filter((s) => s.id !== showId).slice(0, limit);
};

export const getFeaturedShow = async () => {
  // Use Game of Thrones (id:82) as featured
  const { data } = await tvmazeClient.get('/shows/82');
  return parseShow(data);
};
