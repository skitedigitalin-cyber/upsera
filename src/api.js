import axios from 'axios';

// ==========================================
// API CONFIGURATION
// ==========================================

// Uncomment the Localhost URL for local development
// const BASE_URL = 'http://localhost:5000/api';

// Uncomment the Live URL when deploying to production
const BASE_URL = 'https://admin.upseraacademy.in/api';

// Create an Axios instance with the base URL
const api = axios.create({
  baseURL: BASE_URL,
});

export const API_BASE = BASE_URL;
export default api;
