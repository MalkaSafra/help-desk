import axios from 'axios';
const apiUrl =  'http://localhost:4000';

export const api=axios.create({
    baseURL: apiUrl,
    headers: {
        'Content-Type': 'application/json',
    },
});



api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});
