import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaPlus, FaCheck, FaChevronDown, FaStar } from 'react-icons/fa';
import { useMyList } from '../../hooks/useMyList';
import './ShowCard.css';

const FALLBACK_IMG = 'https://via.placeholder.com/220x330/1a1a1a/666?text=No+Image';

const ShowCard = ({ show, rank }) => {
  const navigate = useNavigate();
  const { isInList, toggleList } = useMyList();
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const inList = isInList(show.id);

  const handleCardClick = useCallback(() => {
    navigate(`/show/${show.id}`);
  }, [navigate, show.id]);

  const handleListClick = useCallback(
    (e) => {
      e.stopPropagation();
      toggleList(show);
    },
    [toggleList, show]
  );

  const imgSrc = imgError ? FALLBACK_IMG : (show.image || FALLBACK_IMG);

  return (
    <motion.div
      className="card"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ zIndex: 10 }}
    >
      {/* Rank badge */}
      {rank !== undefined && (
        <div className="card__rank">{rank + 1}</div>
      )}

      {/* Poster */}
      <div className="card__poster-wrap" onClick={handleCardClick}>
        <img
          src={imgSrc}
          alt={show.name}
          className="card__poster"
          loading="lazy"
          onError={() => setImgError(true)}
        />
        {/* Rating badge */}
        {show.rating && (
          <div className="card__rating-badge">
            <FaStar className="card__rating-star" />
            {show.rating.toFixed(1)}
          </div>
        )}
      </div>

      {/* Netflix-style Hover Expand */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="card__hover"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {/* Preview Image */}
            <div className="card__hover-img-wrap">
              <img
                src={imgSrc}
                alt={show.name}
                className="card__hover-img"
                loading="lazy"
              />
              <div className="card__hover-img-gradient" />
            </div>

            {/* Hover Actions */}
            <div className="card__hover-body">
              <div className="card__hover-actions">
                <motion.button
                  className="card__action card__action--play"
                  onClick={handleCardClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Play"
                >
                  <FaPlay />
                </motion.button>

                <motion.button
                  className={`card__action card__action--list ${inList ? 'card__action--in-list' : ''}`}
                  onClick={handleListClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title={inList ? 'Remove from List' : 'Add to List'}
                >
                  {inList ? <FaCheck /> : <FaPlus />}
                </motion.button>

                <motion.button
                  className="card__action card__action--details"
                  onClick={handleCardClick}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="More Details"
                >
                  <FaChevronDown />
                </motion.button>
              </div>

              <h3 className="card__hover-title">{show.name}</h3>

              <div className="card__hover-meta">
                {show.rating && (
                  <span className="card__hover-rating">
                    <FaStar className="card__hover-star" />
                    {show.rating.toFixed(1)}
                  </span>
                )}
                {show.premiered && (
                  <span className="card__hover-year">
                    {new Date(show.premiered).getFullYear()}
                  </span>
                )}
                {show.status === 'Running' && (
                  <span className="card__hover-running">● New Episodes</span>
                )}
              </div>

              {show.genres?.length > 0 && (
                <div className="card__hover-genres">
                  {show.genres.slice(0, 3).map((g, i) => (
                    <React.Fragment key={g}>
                      {i > 0 && <span className="card__hover-dot">·</span>}
                      <span className="card__hover-genre">{g}</span>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default React.memo(ShowCard);
