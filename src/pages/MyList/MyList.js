import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBookmark, FaPlay } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useMyList } from '../../hooks/useMyList';
import ShowCard from '../../components/ShowCard/ShowCard';
import './MyList.css';

const MyList = () => {
  const { myList } = useMyList();
  const navigate = useNavigate();

  return (
    <div className="mylist">
      {/* Page Header */}
      <div className="mylist__header">
        <div className="mylist__header-inner">
          <FaBookmark className="mylist__header-icon" />
          <div>
            <h1 className="mylist__title">My List</h1>
            <p className="mylist__subtitle">
              {myList.length > 0
                ? `${myList.length} show${myList.length !== 1 ? 's' : ''} saved`
                : 'Your saved shows will appear here'}
            </p>
          </div>
        </div>
      </div>

      <div className="mylist__body">
        <AnimatePresence mode="popLayout">
          {myList.length === 0 ? (
            <motion.div
              className="mylist__empty"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mylist__empty-illustration">
                <div className="mylist__empty-circle">
                  <FaBookmark />
                </div>
              </div>
              <h2>Your list is empty</h2>
              <p>
                Browse shows and click the <strong>+</strong> button to save them here.
              </p>
              <motion.button
                className="mylist__browse-btn"
                onClick={() => navigate('/')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaPlay /> Browse Shows
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              className="mylist__grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {myList.map((show, idx) => (
                <motion.div
                  key={show.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
                  transition={{ delay: idx * 0.04, duration: 0.3 }}
                >
                  <ShowCard show={show} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MyList;
