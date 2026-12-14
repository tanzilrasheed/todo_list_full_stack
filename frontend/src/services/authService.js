import { api } from "../adapter/api";

export const auth = {
    login: (username, password) => api.post('/auth/login', { username, password }),

    signup: (name, username, password) => api.post('/auth/register', { name, username, password }),

    getCurrentUser: () => api.get('/auth/me'),

    logout: () => api.post('/auth/logout')
};