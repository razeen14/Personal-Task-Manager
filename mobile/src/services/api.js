import axios from 'axios';

// 10.0.2.2 routes to your host machine from Android emulator
// Change to your LAN IP when testing on a real device
const BASE_URL = 'http://10.0.2.2:3000';

const api = axios.create({ baseURL: BASE_URL });

const authHeader = (token) => ({ Authorization: `Bearer ${token}` });

export const taskService = {
  createTask: async (getIdToken, data) => {
    const token = await getIdToken();
    const res = await api.post('/tasks', data, { headers: authHeader(token) });
    return res.data.task;
  },

  getTasks: async (getIdToken) => {
    const token = await getIdToken();
    const res = await api.get('/tasks', { headers: authHeader(token) });
    return res.data.tasks;
  },

  updateTask: async (getIdToken, taskId, updates) => {
    const token = await getIdToken();
    const res = await api.patch(`/tasks/${taskId}`, updates, { headers: authHeader(token) });
    return res.data.task;
  },

  deleteTask: async (getIdToken, taskId) => {
    const token = await getIdToken();
    await api.delete(`/tasks/${taskId}`, { headers: authHeader(token) });
  },
};
