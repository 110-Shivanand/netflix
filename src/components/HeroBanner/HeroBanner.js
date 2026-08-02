import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaInfoCircle, FaPlus, FaCheck, FaStar } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import { fetchFeatured, fetchTrending } from '../../api/api';
import { useMyList } from '../../hooks/useMyList';
import SkeletonHero from '../Skeletons/SkeletonHero';
import './HeroBanner.css';

const HeroBanner = () => {
  const navigate = useNavigate();
  const { isInList, toggleList } = useMyList();
  const [currentIndex, setCurrentIndex] = useState(0);

  const { data: featured, isLoading: featuredLoading } = useQuery({
    queryKey: ['featured'],
    queryFn: fetchFeatured,
  });

  const { data: trending } = useQuery({
    queryKey: ['trending', 20],
    queryFn: () => fetchTrending(20),
  });

  // Build carousel items from featured + top trending shows
  const bannerShows = React.useMemo(() => {
    if (!trending) return featured ? [featured] : [];
    const top5 = trending.slice(0, 5);
    return featured
      ? [featured, ...top5.filter((s) => s.id !== featured.id).slice(0, 4)]
      : top5;
  }, [featured, trending]);

  const currentShow = bannerShows[currentIndex];

  // Auto-rotate every 8 seconds
  useEffect(() => {
    if (bannerShows.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bannerShows.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [bannerShows.length]);

  if (featuredLoading) return <SkeletonHero />;
  if (!currentShow) return null;

  const inList = isInList(currentShow.id);
  const summary = currentShow.summary
    ? currentShow.summary.substring(0, 180) +
      (currentShow.summary.length > 180 ? '...' : '')
    : '';

  const handleDotClick = (idx) => {
    if (idx === currentIndex) return;
    setCurrentIndex(idx);
  };

  return (
    <div className="hero">
      {/* Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentShow.id}
          className="hero__backdrop"
          style={{
            backgroundImage: `url(${currentShow.backdrop || currentShow.image})`,
          }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="hero__gradient-left" />
      <div className="hero__gradient-bottom" />
      <div className="hero__gradient-top" />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`content-${currentShow.id}`}
          className="hero__content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
        >
          {/* Genres */}
          {currentShow.genres?.length > 0 && (
            <div className="hero__genres">
              {currentShow.genres.slice(0, 3).map((g, i) => (
                <React.Fragment key={g}>
                  <span className="hero__genre">{g}</span>
                  {i < Math.min(currentShow.genres.length, 3) - 1 && (
                    <span className="hero__genre-dot">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="hero__title">{currentShow.name}</h1>

          {/* Meta */}
          <div className="hero__meta">
            {currentShow.rating && (
              <span className="hero__rating">
                <FaStar className="hero__rating-star" />
                {currentShow.rating.toFixed(1)}
              </span>
            )}
            {currentShow.premiered && (
              <span className="hero__year">
                {new Date(currentShow.premiered).getFullYear()}
              </span>
            )}
            {currentShow.language && (
              <span className="hero__language">{currentShow.language}</span>
            )}
            {currentShow.status && (
              <span
                className={`hero__status hero__status--${currentShow.status.toLowerCase()}`}
              >
                {currentShow.status}
              </span>
            )}
          </div>

          {/* Description */}
          {summary && <p className="hero__summary">{summary}</p>}

          {/* Buttons */}
          <div className="hero__buttons">
            <motion.button
              className="hero__btn hero__btn--play"
              onClick={() => navigate(`/show/${currentShow.id}`)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaPlay className="hero__btn-icon" />
              Play
            </motion.button>

            <motion.button
              className="hero__btn hero__btn--info"
              onClick={() => navigate(`/show/${currentShow.id}`)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaInfoCircle className="hero__btn-icon" />
              More Info
            </motion.button>

            <motion.button
              className={`hero__btn hero__btn--list ${inList ? 'hero__btn--in-list' : ''}`}
              onClick={() => toggleList(currentShow)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={inList ? 'Remove from My List' : 'Add to My List'}
            >
              {inList ? <FaCheck /> : <FaPlus />}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Carousel Dots */}
      {bannerShows.length > 1 && (
        <div className="hero__dots">
          {bannerShows.map((_, idx) => (
            <button
              key={idx}
              className={`hero__dot ${idx === currentIndex ? 'hero__dot--active' : ''}`}
              onClick={() => handleDotClick(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
