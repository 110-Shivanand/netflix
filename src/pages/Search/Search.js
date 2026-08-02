import React, { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes, FaClock, FaFire } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import { searchShows, fetchTrending } from '../../api/api';
import { useDebounce } from '../../hooks/useDebounce';
import ShowCard from '../../components/ShowCard/ShowCard';
import './Search.css';

const SEARCH_HISTORY_KEY = 'sv_search_history';

const getHistory = () => {
  try {
    return JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
};

const addToHistory = (query) => {
  const history = getHistory().filter((h) => h !== query);
  const updated = [query, ...history].slice(0, 8);
  localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
};

const removeFromHistory = (query) => {
  const updated = getHistory().filter((h) => h !== query);
  localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
};

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(initialQ);
  const [history, setHistory] = useState(getHistory);
  const debouncedQuery = useDebounce(inputValue, 350);

  // Sync URL param to input
  useEffect(() => {
    if (initialQ && initialQ !== inputValue) {
      setInputValue(initialQ);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQ]);

  // Search results
  const { data: results, isFetching: searching } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => searchShows(debouncedQuery),
    enabled: debouncedQuery.trim().length >= 2,
    staleTime: 2 * 60 * 1000,
  });

  // Trending (shown when no query)
  const { data: trending } = useQuery({
    queryKey: ['trending', 20],
    queryFn: () => fetchTrending(20),
  });

  const handleSearch = useCallback((query) => {
    if (!query.trim()) return;
    addToHistory(query.trim());
    setHistory(getHistory());
    setSearchParams({ q: query.trim() });
  }, [setSearchParams]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleClear = () => {
    setInputValue('');
    setSearchParams({}, { replace: true });
  };

  const handleHistoryClick = (q) => {
    setInputValue(q);
    handleSearch(q);
  };

  const handleHistoryRemove = (e, q) => {
    e.stopPropagation();
    removeFromHistory(q);
    setHistory(getHistory());
  };

  const showResults = debouncedQuery.trim().length >= 2;
  const showEmpty = showResults && !searching && results?.length === 0;

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="search-page">
      {/* Header */}
      <div className="search-page__header">
        <h1 className="search-page__heading">Search</h1>

        {/* Search input */}
        <div className="search-page__input-wrap">
          <FaSearch className="search-page__input-icon" />
          <input
            type="text"
            className="search-page__input"
            placeholder="Search titles, genres, actors..."
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(inputValue)}
            autoFocus
          />
          {inputValue && (
            <button className="search-page__clear" onClick={handleClear}>
              <FaTimes />
            </button>
          )}
          {searching && <div className="search-page__spinner" />}
        </div>
      </div>

      <div className="search-page__body">
        {/* Search History */}
        {!showResults && history.length > 0 && (
          <motion.section
            className="search-page__section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="search-page__section-title">
              <FaClock /> Recent Searches
            </h2>
            <div className="search-page__history">
              {history.map((q) => (
                <div
                  key={q}
                  className="search-page__history-item"
                  onClick={() => handleHistoryClick(q)}
                >
                  <FaClock className="search-page__history-icon" />
                  <span>{q}</span>
                  <button
                    className="search-page__history-remove"
                    onClick={(e) => handleHistoryRemove(e, q)}
                    title="Remove"
                  >
                    <FaTimes />
                  </button>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Trending (no query state) */}
        {!showResults && trending?.length > 0 && (
          <motion.section
            className="search-page__section"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="search-page__section-title">
              <FaFire style={{ color: '#e50914' }} /> Trending Searches
            </h2>
            <div className="search-page__trending-tags">
              {trending.slice(0, 12).map((show) => (
                <motion.button
                  key={show.id}
                  className="search-page__tag"
                  onClick={() => handleHistoryClick(show.name)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {show.name}
                </motion.button>
              ))}
            </div>
          </motion.section>
        )}

        {/* Searching indicator */}
        {searching && showResults && (
          <div className="search-page__loading">
            <div className="search-page__loading-dots">
              <span /><span /><span />
            </div>
            <p>Searching...</p>
          </div>
        )}

        {/* Empty state */}
        {showEmpty && (
          <motion.div
            className="search-page__empty"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="search-page__empty-icon">🔍</div>
            <h3>No results for "{debouncedQuery}"</h3>
            <p>Try different keywords or check the spelling.</p>
            <button className="search-page__empty-btn" onClick={handleClear}>
              Clear Search
            </button>
          </motion.div>
        )}

        {/* Results */}
        {showResults && results?.length > 0 && !searching && (
          <motion.section className="search-page__section">
            <h2 className="search-page__section-title">
              Results for "{debouncedQuery}"
              <span className="search-page__count">{results.length} shows</span>
            </h2>
            <motion.div
              className="search-page__grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {results.map((show) => (
                <motion.div key={show.id} variants={cardVariants}>
                  <ShowCard show={show} />
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* Browse trending when no query */}
        {!showResults && trending?.length > 0 && (
          <motion.section
            className="search-page__section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="search-page__section-title">Browse Popular Shows</h2>
            <motion.div
              className="search-page__grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {trending.slice(0, 20).map((show) => (
                <motion.div key={show.id} variants={cardVariants}>
                  <ShowCard show={show} />
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
