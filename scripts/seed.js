import 'dotenv/config';
import db from '../src/lib/db.js';
import bcrypt from 'bcrypt';

async function seed() {
    try {
        const password = await bcrypt.hash('password123', 10);
        // Cek if user exists
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', ['admin@demo.com']);
        if (rows.length === 0) {
            await db.query(
                'INSERT INTO users (fullname, username, password, email, is_verified) VALUES (?, ?, ?, ?, ?)',
                ['Admin Demo', 'admindemo', password, 'admin@demo.com', true]
            );
            console.log('✅ Guest user created: admin@demo.com / password123');
        } else {
            console.log('ℹ️ Guest user already exists.');
        }
        process.exit(0);
    } catch (err) {
        console.error('❌ Error seeding:', err);
        process.exit(1);
    }
}

seed();
