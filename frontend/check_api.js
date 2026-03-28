import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_URL = process.env.VITE_API_BASE_URL + '/movies';

const checkApi = async () => {
    try {
        const response = await axios.get(API_URL);
        console.log('Total movies:', response.data.length);
        console.log('First 3 movies:', JSON.stringify(response.data.slice(0, 3), null, 2));
    } catch (error) {
        console.error('Error:', error.message);
    }
};

checkApi();
