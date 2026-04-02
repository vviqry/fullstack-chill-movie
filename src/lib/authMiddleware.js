import jwt from 'jsonwebtoken';

export const verifyToken = (req) => {
  // Ambil token dari header: Authorization: "Bearer <token>"
  const authHeader = req.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Autentikasi gagal: Token tidak ditemukan');
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded; // kembalikan data user
  } catch (error) {
    throw new Error('Autentikasi gagal: Token tidak valid atau sudah kadaluarsa');
  }
};
