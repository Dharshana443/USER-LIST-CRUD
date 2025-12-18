import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// CRUD Operations
export const getUsers = () => api.get('/users');
export const getUser = (id) => api.get(`/users/${id}`);
export const createUser = (user) => api.post('/users', user);
export const updateUser = (id, user) => api.put(`/users/${id}`, user);
export const deleteUser = (id) => api.delete(`/users/${id}`);

export default api;