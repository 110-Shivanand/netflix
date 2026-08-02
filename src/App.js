import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar/Navbar';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import PageTransition from './components/PageTransition/PageTransition';
import SkeletonRow from './components/Skeletons/SkeletonRow';

// Lazy-loaded pages for code splitting
const Home      = lazy(() => import('./pages/Home/Home'));
const ShowDetail = lazy(() => import('./pages/ShowDetail/ShowDetail'));
const Search    = lazy(() => import('./pages/Search/Search'));
const MyList    = lazy(() => import('./pages/MyList/MyList'));
const Browse    = lazy(() => import('./pages/Browse/Browse'));
const NotFound  = lazy(() => import('./pages/NotFound/NotFound'));

// Page-level loading fallback
const PageLoader = () => (
  <div style={{ paddingTop: '120px' }}>
    <SkeletonRow />
    <SkeletonRow />
    <SkeletonRow />
  </div>
);

// AnimatePresence needs access to location inside Router
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <Home />
            </Suspense>
          </PageTransition>
        } />

        <Route path="/show/:id" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <ShowDetail />
            </Suspense>
          </PageTransition>
        } />

        <Route path="/search" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <Search />
            </Suspense>
          </PageTransition>
        } />

        <Route path="/my-list" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <MyList />
            </Suspense>
          </PageTransition>
        } />

        <Route path="/tv-shows" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <Browse type="tv" />
            </Suspense>
          </PageTransition>
        } />

        <Route path="/movies" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <Browse type="movies" />
            </Suspense>
          </PageTransition>
        } />

        <Route path="*" element={
          <PageTransition>
            <Suspense fallback={<PageLoader />}>
              <NotFound />
            </Suspense>
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
