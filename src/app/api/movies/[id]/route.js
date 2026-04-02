import { NextResponse } from 'next/server';
import { getMovieById, updateMovie, deleteMovie } from '@/services/movieService';
import { verifyToken } from '@/lib/authMiddleware';

export async function GET(request, { params }) {
  try {
    verifyToken(request);
    const { id } = await params;
    const movie = await getMovieById(id);
    if (!movie) return NextResponse.json({ status: 'error', message: 'Film tidak ditemukan' }, { status: 404 });
    return NextResponse.json({ status: 'success', message: 'Data film berhasil diambil', data: movie }, { status: 200 });
  } catch (error) {
    if (error.message.includes('Autentikasi')) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
    return NextResponse.json({ status: 'error', message: 'Gagal mengambil data film' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    verifyToken(request);
    const { id } = await params;
    const body = await request.json();
    
    const movie = await getMovieById(id);
    if (!movie) return NextResponse.json({ status: 'error', message: 'Film tidak ditemukan' }, { status: 404 });

    const result = await updateMovie(id, body);
    if (result.noFields) {
      return NextResponse.json({ status: 'error', message: 'Minimal satu field harus dikirim' }, { status: 400 });
    }

    const updated = await getMovieById(id);
    return NextResponse.json({ status: 'success', message: 'Film berhasil diperbarui', data: updated }, { status: 200 });
  } catch (error) {
    if (error.message.includes('Autentikasi')) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
    return NextResponse.json({ status: 'error', message: 'Gagal memperbarui film' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    verifyToken(request);
    const { id } = await params;
    
    const result = await deleteMovie(id);
    if (result.affectedRows === 0) return NextResponse.json({ status: 'error', message: 'Film tidak ditemukan' }, { status: 404 });
    return NextResponse.json({ status: 'success', message: 'Film berhasil dihapus' }, { status: 200 });
  } catch (error) {
    if (error.message.includes('Autentikasi')) {
        return NextResponse.json({ status: 'error', message: error.message }, { status: 401 });
    }
    return NextResponse.json({ status: 'error', message: 'Gagal menghapus film' }, { status: 500 });
  }
}
