import { NextResponse } from 'next/server';
import { register } from '@/services/userService';

export async function POST(request) {
  try {
    const body = await request.json();
    let { fullname, username, password, email } = body;
    
    // Support 2-field registration (username, password)
    if (!email && username) email = `${username}@demo.com`;
    if (!fullname && username) fullname = username;

    if (!fullname || !username || !password || !email) {
      return NextResponse.json({ status: 'error', message: 'Semua field wajib diisi' }, { status: 400 });
    }
    const newUser = await register({ fullname, username, password, email });
    return NextResponse.json({
      status: 'success',
      message: 'Registrasi berhasil! Silakan cek email untuk verifikasi akun.',
      data: newUser,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: error.status || 500 });
  }
}
