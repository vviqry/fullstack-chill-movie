
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import MovieRow from "../../components/MovieRow/MovieRow";
import Footer from "../../components/Footer/Footer";
import MovieSkeleton from "../../components/MovieSkeleton/MovieSkeleton";
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchMovies } from '../../store/redux/moviesSlice';
import useWatchlistStore from '../../store/useWatchlistStore';

const Home = () => {
  const dispatch = useDispatch();
  const { fetchWatchlist } = useWatchlistStore();

  // Mengambil data dari Redux store menggunakan useSelector
  const { movies, loading, error } = useSelector((state) => state.movies);

  // Dispatch fetchMovies saat komponen pertama kali dimuat
  useEffect(() => {
    dispatch(fetchMovies());
    fetchWatchlist();
  }, [dispatch, fetchWatchlist]);

  // Helper function untuk filter movies berdasarkan kategori
  const getMoviesByCategory = (category) => {
    return movies.filter(movie => movie.category === category);
  };

  if (loading) {
    return (
      <div className="home-container">
        <Navbar />
        <div style={{ marginTop: '80px' }}>
          <MovieSkeleton />                    
          <MovieSkeleton isVertical={true} />   
          <MovieSkeleton isVertical={true} />   
          <MovieSkeleton isVertical={true} />   
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-container">
        <Navbar />
        <div style={{ color: 'red', textAlign: 'center', marginTop: '100px' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <Navbar />
      <Hero />

      <main className="home-main">
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={getMoviesByCategory('melanjutkanTonton')}
        />

        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={getMoviesByCategory('topRating')}
          isVertical={true}
        />

        <MovieRow
          title="Film Trending"
          movies={getMoviesByCategory('filmTrending')}
          isVertical={true}
        />

        <MovieRow
          title="Rilis Baru"
          movies={getMoviesByCategory('rilisBaru')}
          isVertical={true}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
