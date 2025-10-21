import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const lessonsAPI = {
  getAll: () => api.get('/exercises/'),
  getById: (id) => api.get(`/exercises/${id}`),
  getByCategory: (category) => api.get(`/exercises/category/${category}`),
};

export const progressAPI = {
  getUserProgress: (userId = 'anonymous') => api.get(`/progress/${userId}`),
  updateProgress: (userId, lessonId, exerciseId, score) =>
    api.post(`/progress/${userId}/${lessonId}`, null, {
      params: {
        completed_exercise_id: exerciseId,
        score: score,
      },
    }),
  getUserStats: (userId = 'anonymous') => api.get(`/progress/${userId}/stats`),
};

export default api;
