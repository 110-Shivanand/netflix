import React from 'react';
import HeroBanner from '../../components/HeroBanner/HeroBanner';
import ContentRow from '../../components/ContentRow/ContentRow';
import {
  fetchTrending,
  fetchPopular,
  fetchTopRated,
  fetchByGenre,
} from '../../api/api';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <HeroBanner />

      <div className="home__rows">
        <ContentRow
          title="Trending Now"
          queryKey={['shows', 'trending']}
          fetchFn={() => fetchTrending(20)}
          showRank
        />
        <ContentRow
          title="Popular on StreamVault"
          queryKey={['shows', 'popular']}
          fetchFn={() => fetchPopular(20)}
        />
        <ContentRow
          title="Top Rated"
          queryKey={['shows', 'top_rated']}
          fetchFn={() => fetchTopRated(20)}
          showRank
        />
        <ContentRow
          title="Drama"
          queryKey={['shows', 'genre', 'Drama']}
          fetchFn={() => fetchByGenre('Drama', 20)}
        />
        <ContentRow
          title="Action"
          queryKey={['shows', 'genre', 'Action']}
          fetchFn={() => fetchByGenre('Action', 20)}
        />
        <ContentRow
          title="Comedy"
          queryKey={['shows', 'genre', 'Comedy']}
          fetchFn={() => fetchByGenre('Comedy', 20)}
        />
        <ContentRow
          title="Sci-Fi"
          queryKey={['shows', 'genre', 'Science-Fiction']}
          fetchFn={() => fetchByGenre('Science-Fiction', 20)}
        />
        <ContentRow
          title="Thriller"
          queryKey={['shows', 'genre', 'Thriller']}
          fetchFn={() => fetchByGenre('Thriller', 20)}
        />
        <ContentRow
          title="Crime"
          queryKey={['shows', 'genre', 'Crime']}
          fetchFn={() => fetchByGenre('Crime', 20)}
        />
        <ContentRow
          title="Adventure"
          queryKey={['shows', 'genre', 'Adventure']}
          fetchFn={() => fetchByGenre('Adventure', 20)}
        />
      </div>
    </div>
  );
};

export default Home;
