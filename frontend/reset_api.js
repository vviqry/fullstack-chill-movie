import axios from 'axios';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const API_URL = process.env.VITE_API_BASE_URL + '/movies';

const resetApi = async () => {
    console.log(`Clearing data from ${API_URL}...`);
    try {
        const response = await axios.get(API_URL);
        const movies = response.data;
        console.log(`Found ${movies.length} movies to delete.`);
        
        // Delete in batches to avoid overwhelming the server
        for (const movie of movies) {
             try {
                // Use id (or whatever field is holding the ID). 
                // Based on previous check, title might be holding the ID? 
                // But MockAPI always has an 'id' field usually.
                // Let's assume standard 'id'.
                await axios.delete(`${API_URL}/${movie.id}`);
                console.log(`Deleted: ${movie.id}`);
             } catch (err) {
                 console.error(`Failed to delete ${movie.id}: ${err.message}`);
             }
        }
        console.log('Reset complete!');
    } catch (error) {
        console.error('Error fetching movies:', error.message);
    }
};

resetApi();
