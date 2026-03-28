
import axios from 'axios';
import { movieCategories } from '../data/movies';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const firebaseApi = axios.create({
  baseURL: import.meta.env.VITE_FIREBASE_DB_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const setupInterceptors = (instance, name) => {
  instance.interceptors.request.use(
    (config) => {
      console.log(`📤 [${name}] ${config.method.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => {
      console.error(`❌ [${name}] Request Error:`, error.message);
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response) => {
      console.log(`📥 [${name}] ${response.status} ${response.config.url}`);
      return response;
    },
    (error) => {
      console.error(`❌ [${name}] Response Error: ${error.response?.status || 'Network Error'} ${error.config?.url}`);
      return Promise.reject(error);
    }
  );
};

setupInterceptors(api, 'MockAPI');
setupInterceptors(firebaseApi, 'Firebase');

export const getMovies = async () => {
  try {
    const response = await api.get('/movies');
    return response.data;
  } catch (error) {
    console.warn("API tidak tersedia, menggunakan data lokal.", error.message);
    const allMovies = [];
    Object.entries(movieCategories).forEach(([category, movies]) => {
      movies.forEach(movie => {
        allMovies.push({ ...movie, category });
      });
    });
    return allMovies;
  }
};

export const createMovie = async (movieData) => {
  try {
    const response = await api.post('/movies', movieData);
    return response.data;
  } catch (error) {
    console.error("Error creating movie:", error);
    throw error;
  }
};

export const updateMovie = async (id, movieData) => {
  try {
    const response = await api.put(`/movies/${id}`, movieData);
    return response.data;
  } catch (error) {
    console.error("Error updating movie:", error);
    throw error;
  }
};

export const deleteMovie = async (id) => {
  try {
    const response = await api.delete(`/movies/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting movie:", error);
    throw error;
  }
};

export const getWatchlist = async () => {
  try {
    const response = await firebaseApi.get('/watchlist.json');
    const data = response.data;

    if (!data) return []; 

    return Object.entries(data).map(([firebaseKey, movie]) => ({
      ...movie,
      firebaseKey, 
    }));
  } catch (error) {
    console.error("Error fetching watchlist:", error);
    throw error;
  }
};

export const addWatchlistItem = async (movie) => {
  try {
    
    const { firebaseKey, ...movieData } = movie;
    const response = await firebaseApi.post('/watchlist.json', movieData);
    return {
      ...movieData,
      firebaseKey: response.data.name, 
    };
  } catch (error) {
    console.error("Error adding to watchlist:", error);
    throw error;
  }
};

export const removeWatchlistItem = async (firebaseKey) => {
  try {
    await firebaseApi.delete(`/watchlist/${firebaseKey}.json`);
    return firebaseKey;
  } catch (error) {
    console.error("Error removing from watchlist:", error);
    throw error;
  }
};

export const getProfile = async () => {
  try {
    const response = await firebaseApi.get('/profile.json');
    if (!response.data) {
      
      return {
        username: 'William',
        email: 'william1980@gmail.com',
        password: '************',
        avatar: '/avatar.png',
      };
    }
    return response.data;
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};

export const updateProfile = async (profileData) => {
  try {
    const response = await firebaseApi.put('/profile.json', profileData);
    return response.data;
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
};

export default api;
