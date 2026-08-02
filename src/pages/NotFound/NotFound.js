import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaSearch } from 'react-icons/fa';
import './NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound">
      <motion.div
        className="notfound__content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="notfound__code">404</div>
        <h1 className="notfound__title">Lost in the Stream</h1>
        <p className="notfound__desc">
          We can't find the page you're looking for. It might have been removed, renamed, or never existed.
        </p>
        <div className="notfound__actions">
          <motion.button
            className="notfound__btn notfound__btn--home"
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaHome /> Back to Home
          </motion.button>
          <motion.button
            className="notfound__btn notfound__btn--search"
            onClick={() => navigate('/search')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaSearch /> Search Shows
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
