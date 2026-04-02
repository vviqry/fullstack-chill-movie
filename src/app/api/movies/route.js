import { NextResponse } from 'next/server';
import { getAllMovies, addMovie } from '@/services/movieService';
import { verifyToken } from '@/lib/authMiddleware';

const ALLOWED_GENRES  = ['action', 'drama', 'comedy', 'horror', 'romance', 'sci-fi', 'thriller'];
const ALLOWED_SORT_BY = ['id', 'title', 'tahun_rilis'];
const ALLOWED_ORDER   = ['asc', 'desc'];

export async function GET(request) {
  try {
    verifyToken(request); // Protect route
    const url = new URL(request.url);
    const genre = url.searchParams.get('genre');
    const sortBy = url.searchParams.get('sortBy');
    const order = url.searchParams.get('order');
    const search = url.searchParams.get('search');

    if (genre && !ALLOWED_GENRES.includes(genre.toLowerCase())) {
      return NextResponse.json({ status: 'error', message: `Genre valid: ${ALLOWED_GENRES.join(', ')}` }, { status: 400 });
    }
    if (sortBy && !ALLOWED_SORT_BY.includes(sortBy.toLowerCase())) {
      return NextResponse.json({ status: 'error', message: `sortBy valid: ${ALLOWED_SORT_BY.join(', ')}` }, { status: 400 });
    }
    if (order && !ALLOWED_ORDER.includes(order.toLowerCase())) {
      return NextResponse.json({ status: 'error', message: `order valid: asc, desc` }, { status: 400 });
    }

    const movies = await getAllMovies({ genre, sortBy, order, search });
    return NextResponse.json({ status: 'success', message: 'Data film berhasil diambil', data: movies }, { status: 200 });
  } catch (error) {
    console.error("❌ /api/movies error:", error.message, error.stack);
    if (error.message && error.message.includes('Autentikasi')) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
    return NextResponse.json({ status: 'error', message: 'Gagal mengambil data film', detail: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    verifyToken(request);
    const body = await request.json();
    const { judul, deskripsi, tahun_rilis } = body;
    if (!judul || !deskripsi || tahun_rilis === undefined) {
      return NextResponse.json({ status: 'error', message: 'Field judul, deskripsi, tahun_rilis wajib diisi' }, { status: 400 });
    }
    const newMovie = await addMovie({ judul, deskripsi, tahun_rilis });
    return NextResponse.json({ status: 'success', message: 'Film berhasil ditambahkan', data: newMovie }, { status: 201 });
  } catch (error) {
    if (error.message.includes('Autentikasi')) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
    return NextResponse.json({ status: 'error', message: 'Gagal menambahkan film', detail: error.message  }, { status: 500 });
  }
}
