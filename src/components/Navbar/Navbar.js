import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaBell, FaCaretDown, FaBars, FaTimes } from 'react-icons/fa';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'TV Shows', path: '/tv-shows' },
  { label: 'Movies', path: '/movies' },
  { label: 'My List', path: '/my-list' },
];

const Navbar = () => {
  const { scrolled } = useScrollDirection();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close search on route change
  useEffect(() => {
    setSearchOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const handleSearchKey = (e) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      setSearchQuery('');
    }
    if (e.key === 'Enter') {
      handleSearchSubmit(e);
    }
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">NETFLIX</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="navbar__controls">
          {/* Search */}
          <div className={`navbar__search ${searchOpen ? 'navbar__search--open' : ''}`}>
            <button
              className="navbar__icon-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <FaSearch />
            </button>
            <AnimatePresence>
              {searchOpen && (
                <motion.form
                  className="navbar__search-form"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSearchSubmit}
                >
                  <input
                    ref={searchInputRef}
                    type="text"
                    className="navbar__search-input"
                    placeholder="Titles, genres, people..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKey}
                  />
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Bell */}
          <button className="navbar__icon-btn" aria-label="Notifications">
            <FaBell />
          </button>

          {/* Profile */}
          <div className="navbar__profile">
            <img
              className="navbar__avatar"
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
              alt="Profile"
            />
            <FaCaretDown className="navbar__caret" />
            <div className="navbar__profile-menu">
              <Link to="/my-list" className="navbar__profile-item">My List</Link>
              <Link to="/search" className="navbar__profile-item">Search</Link>
              <hr className="navbar__profile-divider" />
              <span className="navbar__profile-item navbar__profile-item--muted">Sign Out</span>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="navbar__hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.path} to={link.path} className="navbar__mobile-link">
                {link.label}
              </Link>
            ))}
            <form onSubmit={handleSearchSubmit} className="navbar__mobile-search">
              <input
                type="text"
                placeholder="Search shows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="navbar__mobile-search-input"
              />
              <button type="submit" className="navbar__mobile-search-btn">
                <FaSearch />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
