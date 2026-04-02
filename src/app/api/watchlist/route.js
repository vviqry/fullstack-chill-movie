import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/authMiddleware';
import { getWatchlistByUser, addToWatchlist, removeFromWatchlist } from '@/services/watchlistService';
import { getMovieById } from '@/services/movieService';

export async function GET(request) {
  try {
    const user = verifyToken(request);
    const watchlist = await getWatchlistByUser(user.id);
    return NextResponse.json({ status: 'success', data: watchlist }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
  }
}

export async function POST(request) {
  try {
    const user = verifyToken(request);
    const { movieId } = await request.json();

    if (!movieId) {
      return NextResponse.json({ status: 'error', message: 'movieId wajib diisi' }, { status: 400 });
    }

    await addToWatchlist(user.id, movieId);
    const movie = await getMovieById(movieId);
    
    return NextResponse.json({ 
      status: 'success', 
      message: 'Berhasil ditambahkan ke watchlist', 
      data: movie 
    }, { status: 201 });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
        return NextResponse.json({ status: 'error', message: 'Sudah ada di watchlist' }, { status: 409 });
    }
    return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
  }
}

export async function DELETE(request) {
    try {
      const user = verifyToken(request);
      const url = new URL(request.url);
      const movieId = url.searchParams.get('movieId');
  
      if (!movieId) {
        return NextResponse.json({ status: 'error', message: 'movieId wajib dikirim lewat query params' }, { status: 400 });
      }
  
      await removeFromWatchlist(user.id, movieId);
      return NextResponse.json({ status: 'success', message: 'Berhasil dihapus dari watchlist' }, { status: 200 });
    } catch (error) {
      return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
  }
