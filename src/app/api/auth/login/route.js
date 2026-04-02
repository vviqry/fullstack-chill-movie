import { NextResponse } from 'next/server';
import { login } from '@/services/userService';

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json({ status: 'error', message: 'Email dan password wajib diisi' }, { status: 400 });
    }
    const result = await login({ email, password });
    return NextResponse.json({ status: 'success', message: 'Login berhasil', data: result }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: error.status || 500 });
  }
}
