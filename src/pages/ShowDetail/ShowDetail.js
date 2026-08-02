import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaPlay, FaPlus, FaCheck, FaStar, FaCalendarAlt,
  FaGlobe, FaClock, FaArrowLeft, FaTv, FaChevronDown
} from 'react-icons/fa';
import ReactPlayer from 'react-player';
import { fetchShowDetail, fetchTrailer } from '../../api/api';
import { useMyList } from '../../hooks/useMyList';
import ContentRow from '../../components/ContentRow/ContentRow';
import { fetchSimilar } from '../../api/api';
import './ShowDetail.css';

const FALLBACK_PERSON = 'https://via.placeholder.com/130x180/1a1a1a/666?text=No+Photo';

const ShowDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInList, toggleList } = useMyList();
  const [selectedSeason, setSelectedSeason] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);
  const [imgErrors, setImgErrors] = useState({});

  const showId = parseInt(id, 10);

  const { data: show, isLoading, error } = useQuery({
    queryKey: ['show', showId],
    queryFn: () => fetchShowDetail(showId),
    enabled: !!showId,
  });

  const { data: trailerData } = useQuery({
    queryKey: ['trailer', showId],
    queryFn: () => fetchTrailer(showId),
    enabled: !!showId,
  });

  if (isLoading) return <DetailSkeleton />;
  if (error || !show) return <ErrorState onBack={() => navigate(-1)} />;

  const inList = isInList(show.id);
  const activeSeason = show.seasons?.[selectedSeason];

  const handleImgError = (id) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="detail">
      {/* Hero */}
      <div className="detail__hero">
        <div
          className="detail__hero-bg"
          style={{ backgroundImage: `url(${show.backdrop || show.image})` }}
        />
        <div className="detail__hero-gradient-left" />
        <div className="detail__hero-gradient-bottom" />

        {/* Back button */}
        <button className="detail__back" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          <span>Back</span>
        </button>

        {/* Hero content */}
        <motion.div
          className="detail__hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {show.genres?.length > 0 && (
            <div className="detail__genres">
              {show.genres.map((g) => (
                <span key={g} className="detail__genre-badge">{g}</span>
              ))}
            </div>
          )}

          <h1 className="detail__title">{show.name}</h1>

          <div className="detail__meta">
            {show.rating && (
              <span className="detail__rating">
                <FaStar /> {show.rating.toFixed(1)}
              </span>
            )}
            {show.premiered && (
              <span className="detail__meta-item">
                <FaCalendarAlt /> {show.premiered}
              </span>
            )}
            {show.runtime && (
              <span className="detail__meta-item">
                <FaClock /> {show.runtime} min/ep
              </span>
            )}
            {show.language && (
              <span className="detail__meta-item">
                <FaGlobe /> {show.language}
              </span>
            )}
            {show.network && (
              <span className="detail__meta-item">
                <FaTv /> {show.network}
              </span>
            )}
            {show.status && (
              <span className={`detail__status detail__status--${show.status.toLowerCase()}`}>
                {show.status}
              </span>
            )}
          </div>

          <div className="detail__actions">
            <motion.button
              className="detail__btn detail__btn--play"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowTrailer(!showTrailer)}
            >
              <FaPlay /> {showTrailer ? 'Close Trailer' : 'Watch Trailer'}
            </motion.button>

            <motion.button
              className={`detail__btn detail__btn--list ${inList ? 'detail__btn--in-list' : ''}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggleList(show)}
            >
              {inList ? <FaCheck /> : <FaPlus />}
              {inList ? 'In My List' : 'Add to List'}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Main content */}
      <div className="detail__body">

        {/* Trailer Player */}
        <AnimatePresence>
          {showTrailer && (
            <motion.div
              className="detail__trailer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="detail__player-wrap">
                {trailerData?.video_id ? (
                  <ReactPlayer
                    url={`https://www.youtube.com/watch?v=${trailerData.video_id}`}
                    width="100%"
                    height="100%"
                    controls
                    playing={false}
                    className="detail__player"
                  />
                ) : (
                  <div className="detail__no-trailer">
                    <FaPlay className="detail__no-trailer-icon" />
                    <p>Trailer not available</p>
                    <span>No YouTube API key configured</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two-column layout */}
        <div className="detail__layout">
          {/* Summary */}
          <div className="detail__main">
            {show.summary && (
              <section className="detail__section">
                <h2 className="detail__section-title">About</h2>
                <p className="detail__summary">{show.summary}</p>
              </section>
            )}

            {/* Cast */}
            {show.cast?.length > 0 && (
              <section className="detail__section">
                <h2 className="detail__section-title">Cast</h2>
                <div className="detail__cast">
                  {show.cast.map((member) => (
                    <div key={member.id} className="detail__cast-card">
                      <div className="detail__cast-img-wrap">
                        <img
                          src={imgErrors[member.id] ? FALLBACK_PERSON : (member.image || FALLBACK_PERSON)}
                          alt={member.name}
                          className="detail__cast-img"
                          loading="lazy"
                          onError={() => handleImgError(member.id)}
                        />
                      </div>
                      <div className="detail__cast-info">
                        <span className="detail__cast-name">{member.name}</span>
                        <span className="detail__cast-role">{member.character}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Seasons & Episodes */}
            {show.seasons?.length > 0 && (
              <section className="detail__section">
                <div className="detail__seasons-header">
                  <h2 className="detail__section-title">Episodes</h2>
                  <div className="detail__season-select-wrap">
                    <select
                      className="detail__season-select"
                      value={selectedSeason}
                      onChange={(e) => setSelectedSeason(Number(e.target.value))}
                    >
                      {show.seasons.map((s, idx) => (
                        <option key={s.season} value={idx}>
                          Season {s.season} ({s.episode_count} episodes)
                        </option>
                      ))}
                    </select>
                    <FaChevronDown className="detail__season-select-icon" />
                  </div>
                </div>

                {activeSeason && (
                  <div className="detail__episodes">
                    {activeSeason.episodes.slice(0, 12).map((ep, idx) => (
                      <motion.div
                        key={ep.id}
                        className="detail__episode"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <div className="detail__episode-num">{ep.number || idx + 1}</div>
                        {ep.image && (
                          <div className="detail__episode-thumb">
                            <img
                              src={ep.image}
                              alt={ep.name}
                              loading="lazy"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                        <div className="detail__episode-info">
                          <span className="detail__episode-name">{ep.name}</span>
                          <div className="detail__episode-meta">
                            {ep.airdate && <span>{ep.airdate}</span>}
                            {ep.runtime && <span>{ep.runtime} min</span>}
                          </div>
                          {ep.summary && (
                            <p className="detail__episode-summary">{ep.summary}</p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                    {activeSeason.episodes.length > 12 && (
                      <p className="detail__episodes-more">
                        + {activeSeason.episodes.length - 12} more episodes
                      </p>
                    )}
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="detail__sidebar">
            <div className="detail__info-card">
              <h3 className="detail__info-title">Show Info</h3>
              <ul className="detail__info-list">
                {show.type && (
                  <li>
                    <span className="detail__info-label">Type</span>
                    <span className="detail__info-value">{show.type}</span>
                  </li>
                )}
                {show.network && (
                  <li>
                    <span className="detail__info-label">Network</span>
                    <span className="detail__info-value">{show.network}</span>
                  </li>
                )}
                {show.premiered && (
                  <li>
                    <span className="detail__info-label">Premiered</span>
                    <span className="detail__info-value">{show.premiered}</span>
                  </li>
                )}
                {show.language && (
                  <li>
                    <span className="detail__info-label">Language</span>
                    <span className="detail__info-value">{show.language}</span>
                  </li>
                )}
                {show.status && (
                  <li>
                    <span className="detail__info-label">Status</span>
                    <span className={`detail__info-value detail__status detail__status--${show.status.toLowerCase()}`}>
                      {show.status}
                    </span>
                  </li>
                )}
                {show.runtime && (
                  <li>
                    <span className="detail__info-label">Runtime</span>
                    <span className="detail__info-value">{show.runtime} min</span>
                  </li>
                )}
                {show.seasons?.length > 0 && (
                  <li>
                    <span className="detail__info-label">Seasons</span>
                    <span className="detail__info-value">{show.seasons.length}</span>
                  </li>
                )}
                {show.rating && (
                  <li>
                    <span className="detail__info-label">Rating</span>
                    <span className="detail__info-value detail__info-rating">
                      <FaStar /> {show.rating.toFixed(1)} / 10
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </aside>
        </div>

        {/* Similar Shows */}
        {show.similar?.length > 0 && (
          <div className="detail__similar">
            <ContentRow
              title="More Like This"
              queryKey={['similar', showId]}
              fetchFn={() => fetchSimilar(showId)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

// Loading skeleton
const DetailSkeleton = () => (
  <div className="detail">
    <div className="detail__hero detail__hero--skeleton" />
    <div className="detail__body">
      <div className="detail__layout">
        <div className="detail__main">
          <div className="skeleton-block" style={{ height: 120, borderRadius: 8, marginBottom: 32 }} />
          <div className="skeleton-block" style={{ height: 200, borderRadius: 8 }} />
        </div>
      </div>
    </div>
  </div>
);

const ErrorState = ({ onBack }) => (
  <div className="detail__error">
    <h2>Show not found</h2>
    <p>We couldn't load this show. Please try again.</p>
    <button onClick={onBack} className="detail__btn detail__btn--play" style={{ marginTop: 20 }}>
      <FaArrowLeft /> Go Back
    </button>
  </div>
);

export default ShowDetail;
