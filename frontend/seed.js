import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';
import dotenv from 'dotenv';

// Load env vars
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'src', 'data', 'db.json');
const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const API_URL = process.env.VITE_API_BASE_URL + '/movies';

const seedData = async () => {
    console.log(`Seeding data to ${API_URL}...`);
    
    for (const movie of data.movies) {
        try {
            // Construct payload with ONLY the fields defined in MockAPI schema
            const payload = {
                title: movie.title,
                image: movie.image,
                rating: movie.rating || "",
                category: movie.category,
                isNewEpisode: movie.isNewEpisode || false, 
                isTop10: movie.isTop10 || false
            };
            
            await axios.post(API_URL, payload);
            console.log(`Added: ${movie.title}`);
        } catch (error) {
            console.error(`Failed to add ${movie.title}:`, error.message);
            if (error.response) {
                console.error('Error details:', error.response.data);
            }
        }
    }
    console.log('Seeding complete!');
};

seedData();
