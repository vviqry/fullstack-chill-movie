import db from '../lib/db.js';

const getWatchlistByUser = async (userId) => {
  const [rows] = await db.query(
    `SELECT w.id as watchlist_id, m.* 
     FROM Watchlist w 
     JOIN SeriesFilm m ON w.movie_id = m.id 
     WHERE w.user_id = ?`,
    [userId]
  );
  return rows;
};

const addToWatchlist = async (userId, movieId) => {
  const [result] = await db.query(
    'INSERT INTO Watchlist (user_id, movie_id) VALUES (?, ?)',
    [userId, movieId]
  );
  return result;
};

const removeFromWatchlist = async (userId, movieId) => {
  const [result] = await db.query(
    'DELETE FROM Watchlist WHERE user_id = ? AND movie_id = ?',
    [userId, movieId]
  );
  return result;
};

const checkInWatchlist = async (userId, movieId) => {
  const [rows] = await db.query(
    'SELECT * FROM Watchlist WHERE user_id = ? AND movie_id = ?',
    [userId, movieId]
  );
  return rows.length > 0;
};

export { getWatchlistByUser, addToWatchlist, removeFromWatchlist, checkInWatchlist };
