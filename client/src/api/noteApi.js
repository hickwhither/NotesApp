import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/notes';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const noteApi = {
  async getAll() {
    const { data } = await apiClient.get('/');
    return data;
  },

  async create(payload) {
    const { data } = await apiClient.post('/', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await apiClient.put(`/${id}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await apiClient.delete(`/${id}`);
    return data;
  },
};
