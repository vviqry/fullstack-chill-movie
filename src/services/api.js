
import axios from 'axios';
import { movieCategories } from '../data/movies';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const firebaseApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_FIREBASE_DB_URL || 'https://chill-movie-3b56f-default-rtdb.asia-southeast1.firebasedatabase.app',
  headers: {
    'Content-Type': 'application/json',
  },
});

const setupInterceptors = (instance, name) => {
  instance.interceptors.request.use(
    (config) => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
};

setupInterceptors(api, 'MockAPI');
setupInterceptors(firebaseApi, 'Firebase');

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data; // Response is { status: 'success', data: { token, user } }
};

export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data; // Response is { status: 'success', data: { id, ... } }
};

export const getMovies = async () => {
  try {
    const response = await api.get('/movies');
    console.log("Response from /api/movies:", response.data);
    const moviesData = response.data.data || response.data;
    if (!Array.isArray(moviesData)) {
      console.error("moviesData is NOT an array! It is:", moviesData);
      return [];
    }
    return moviesData;
  } catch (error) {
    console.warn("API tidak tersedia, menggunakan data lokal.", error.message);
    const allMovies = [];
    if (movieCategories) {
        Object.entries(movieCategories).forEach(([category, movies]) => {
          movies.forEach(movie => {
            allMovies.push({ ...movie, category });
          });
        });
    }
    console.log("Frontend getMovies Catch: returning array?", Array.isArray(allMovies));
    return allMovies;
  }
};

export const createMovie = async (movieData) => {
  try {
    const response = await api.post('/movies', movieData);
    return response.data;
  } catch (error) {
    console.warn("Error creating movie:", error);
    throw error;
  }
};

export const updateMovie = async (id, movieData) => {
  try {
    const response = await api.put(`/movies/${id}`, movieData);
    return response.data;
  } catch (error) {
    console.warn("Error updating movie:", error);
    throw error;
  }
};

export const deleteMovie = async (id) => {
  try {
    const response = await api.delete(`/movies/${id}`);
    return response.data;
  } catch (error) {
    console.warn("Error deleting movie:", error);
    throw error;
  }
};

export const getWatchlist = async () => {
  try {
    const response = await api.get('/watchlist');
    return response.data.data;
  } catch (error) {
    console.warn("Error fetching watchlist:", error);
    throw error;
  }
};

export const addWatchlistItem = async (movie) => {
  try {
    const response = await api.post('/watchlist', { movieId: movie.id });
    return response.data.data;
  } catch (error) {
    if (error.response?.status === 409) {
      console.log("Movie already in watchlist.");
      // If it's 409, we don't need to alert the user or show error, but we can return the movie to let Zustand add it locally
      // Or we throw a silent dummy error
      return movie; 
    }
    console.warn("Error adding to watchlist:", error);
    throw error;
  }
};

export const removeWatchlistItem = async (movieId) => {
  try {
    await api.delete(`/watchlist?movieId=${movieId}`);
    return movieId;
  } catch (error) {
    console.warn("Error removing from watchlist:", error);
    throw error;
  }
};

export const getProfile = async () => {
  try {
    // Read from localStorage to reflect the MySQL logged-in user
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        return {
          username: user.username || user.fullname || 'Guest',
          email: user.email || 'guest@demo.com',
          password: '************',
          avatar: '/avatar.png',
        };
      }
    }
    
    // Fallback if not logged in
    return {
      username: 'William',
      email: 'william1980@gmail.com',
      password: '************',
      avatar: '/avatar.png',
    };
  } catch (error) {
    console.warn("Error processing profile:", error);
    return {
      username: 'William',
      email: 'william1980@gmail.com',
      password: '************',
      avatar: '/avatar.png',
    };
  }
};

export const updateProfile = async (profileData) => {
  try {
    // We are no longer using Firebase. For this offline/local version, just pretend it succeeds.
    // In a real app, you would send this to /api/profile
    console.log("Mock update profile:", profileData);
    
    // Update local storage if needed
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        let user = JSON.parse(userStr);
        user.username = profileData.username;
        localStorage.setItem('user', JSON.stringify(user));
      }
    }
    
    return { status: 'success' };
  } catch (error) {
    console.warn("Error updating profile:", error);
    throw error;
  }
};

export default api;
