
import { create } from 'zustand';
import { getWatchlist, addWatchlistItem, removeWatchlistItem } from '../services/api';

const useWatchlistStore = create((set, get) => ({
  watchlist: [],
  loading: false,
  error: null,

  fetchWatchlist: async () => {
    set({ loading: true, error: null });
    try {
      const data = await getWatchlist();
      // Pastikan data adalah array dan filter item yang tidak valid
      const cleanData = Array.isArray(data) ? data.filter(m => m && m.id) : [];
      set({ watchlist: cleanData, loading: false });
    } catch (error) {
      set({ error: 'Gagal memuat watchlist.', loading: false });
      console.error(error);
    }
  },

  addToWatchlist: async (movie) => {
    const { watchlist } = get();
    
    if (watchlist.find(m => m.id === movie.id)) return;

    try {
      const savedMovie = await addWatchlistItem(movie);
      if (savedMovie && savedMovie.id) {
        set({ watchlist: [...get().watchlist, savedMovie] });
      }
    } catch (error) {
      console.error('Gagal menambah ke watchlist:', error);
    }
  },

  removeFromWatchlist: async (id) => {
    const { watchlist } = get();
    const movie = watchlist.find(m => m.id === id);
    if (!movie) return;

    try {
      await removeWatchlistItem(movie.id);
      set({
        watchlist: get().watchlist.filter(m => m.id !== id)
      });
    } catch (error) {
      console.error('Gagal menghapus dari watchlist:', error);
    }
  },

  isInWatchlist: (id) => {
    return get().watchlist.some(m => m && m.id === id);
  },
}));

export default useWatchlistStore;
