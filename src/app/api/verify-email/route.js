import { NextResponse } from 'next/server';
import { verifyEmail } from '@/services/userService';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const token = url.searchParams.get('token');
    if (!token) {
      return NextResponse.json({ status: 'error', message: 'Token tidak ditemukan' }, { status: 400 });
    }
    await verifyEmail(token);
    return NextResponse.json({ status: 'success', message: 'Email Verified Successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ status: 'error', message: error.message }, { status: error.status || 500 });
  }
}
