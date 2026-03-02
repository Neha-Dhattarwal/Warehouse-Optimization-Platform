import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const pathfindingApi = {
    findPath: (data) => api.post('/pathfinding/find-path', data),
};

export const schedulingApi = {
    optimize: (data) => api.post('/scheduling/optimize', data),
};

export const metricsApi = {
    getStats: () => api.get('/metrics/'),
    getComparison: () => api.get('/metrics/comparison'),
};

export default api;
