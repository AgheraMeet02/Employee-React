import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7288/api', // base URL for your backend
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
