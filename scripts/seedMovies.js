import 'dotenv/config';
import db from '../src/lib/db.js';
import { movieCategories } from '../src/data/movies.js';

async function seedMovies() {
    try {
        console.log('🧹 Clearing old movies...');
        await db.query('DELETE FROM SeriesFilm');
        
        console.log('🌱 Seeding movies from movieCategories...');
        
        for (const [category, movies] of Object.entries(movieCategories)) {
            for (const movie of movies) {
                const { title, image, rating = null, isNewEpisode = false, isTop10 = false } = movie;
                
                await db.query(
                    `INSERT INTO SeriesFilm (title, category, image, rating, isNewEpisode, isTop10, deskripsi, tahun_rilis) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        title, 
                        category, 
                        image, 
                        rating, 
                        isNewEpisode ? 1 : 0, 
                        isTop10 ? 1 : 0,
                        `Deskripsi seru untuk ${title}.`, // Dummy description
                        2024 // Dummy year
                    ]
                );
            }
        }

        console.log('✅ Success! Movies seeded correctly.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Error seeding movies:', err);
        process.exit(1);
    }
}

seedMovies();
