
import { useState, useEffect } from 'react';
import { getMovies } from '../services/api';

export const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError("Gagal memuat data film. Silakan coba lagi.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const getMoviesByCategory = (category) => {
    return movies.filter(movie => movie.category === category);
  };

  return { movies, loading, error, getMoviesByCategory };
};
