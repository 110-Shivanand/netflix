import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import ShowCard from '../ShowCard/ShowCard';
import SkeletonRow from '../Skeletons/SkeletonRow';
import './ContentRow.css';

const ContentRow = ({
  title,
  queryKey,
  fetchFn,
  showRank = false,
}) => {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const { data: shows, isLoading, error } = useQuery({
    queryKey,
    queryFn: fetchFn,
    staleTime: 5 * 60 * 1000,
  });

  const checkArrows = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setShowLeftArrow(row.scrollLeft > 10);
    setShowRightArrow(row.scrollLeft + row.clientWidth < row.scrollWidth - 10);
  }, []);

  const scroll = useCallback((direction) => {
    const row = rowRef.current;
    if (!row) return;
    const scrollAmount = row.clientWidth * 0.8;
    row.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
    setTimeout(checkArrows, 400);
  }, [checkArrows]);

  if (isLoading) return <SkeletonRow title={title} />;
  if (error || !shows?.length) return null;

  return (
    <motion.section
      className="content-row"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h2 className="content-row__title">{title}</h2>

      <div className="content-row__container">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            className="content-row__arrow content-row__arrow--left"
            onClick={() => scroll('left')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            aria-label="Scroll left"
          >
            <FaChevronLeft />
          </motion.button>
        )}

        {/* Cards Track */}
        <div
          className="content-row__track"
          ref={rowRef}
          onScroll={checkArrows}
        >
          {shows.map((show, index) => (
            <ShowCard
              key={show.id}
              show={show}
              rank={showRank ? index : undefined}
            />
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.button
            className="content-row__arrow content-row__arrow--right"
            onClick={() => scroll('right')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            aria-label="Scroll right"
          >
            <FaChevronRight />
          </motion.button>
        )}
      </div>
    </motion.section>
  );
};

export default React.memo(ContentRow);
