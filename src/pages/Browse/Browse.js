import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ContentRow from '../../components/ContentRow/ContentRow';
import { fetchByGenre, fetchTrending, fetchTopRated } from '../../api/api';
import './Browse.css';

const TV_GENRES = ['Drama', 'Comedy', 'Thriller', 'Action', 'Crime', 'Mystery', 'Horror', 'Romance', 'Science-Fiction', 'Fantasy', 'Adventure', 'Anime'];
const MOVIE_GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Horror', 'Science-Fiction', 'Romance', 'Crime', 'Adventure', 'Fantasy'];

const Browse = ({ type = 'tv' }) => {
  const genres = type === 'movies' ? MOVIE_GENRES : TV_GENRES;
  const title = type === 'movies' ? 'Movies' : 'TV Shows';
  const [activeGenre, setActiveGenre] = useState('All');

  const filteredGenres = activeGenre === 'All' ? genres : [activeGenre];

  return (
    <div className="browse">
      {/* Header */}
      <div className="browse__header">
        <motion.h1
          className="browse__title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {title}
        </motion.h1>

        {/* Genre Filter Pills */}
        <motion.div
          className="browse__filters"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {['All', ...genres].map((g) => (
            <button
              key={g}
              className={`browse__filter-pill ${activeGenre === g ? 'browse__filter-pill--active' : ''}`}
              onClick={() => setActiveGenre(g)}
            >
              {g}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Content */}
      <div className="browse__content">
        {activeGenre === 'All' && (
          <>
            <ContentRow
              title="Trending Now"
              queryKey={['shows', 'trending']}
              fetchFn={() => fetchTrending(20)}
              showRank
            />
            <ContentRow
              title="Top Rated"
              queryKey={['shows', 'top_rated']}
              fetchFn={() => fetchTopRated(20)}
            />
          </>
        )}

        {filteredGenres.map((genre) => (
          <ContentRow
            key={genre}
            title={genre}
            queryKey={['shows', 'genre', genre]}
            fetchFn={() => fetchByGenre(genre, 20)}
          />
        ))}
      </div>
    </div>
  );
};

export default Browse;
