
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMovies } from '../../services/api';

// Async thunk untuk fetch data movies dari API
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async () => {
    const data = await getMovies();
    return data;
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    movies: [],      // Initial state berupa array kosong
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.movies = action.payload;
        state.loading = false;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Gagal memuat data film.';
      });
  },
});

export default moviesSlice.reducer;
