import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const contractAPI = {
  // GET endpoints
  getSession: () => api.get('/session'),
  getStats: () => api.get('/stats'),
  calculateCost: (units) => api.get(`/calculate-cost?units=${units}`),
  canConsumeUnits: (units) => api.get(`/can-consume?units=${units}`),

  // POST endpoints
  startSession: (unitPrice, deposit) => 
    api.post('/start-session', { unitPrice, deposit }),
  
  reportUsage: (units) => 
    api.post('/report-usage', { units }),
  
  addDeposit: (amount) => 
    api.post('/add-deposit', { amount }),
  
  closeSession: () => 
    api.post('/close-session'),
  
  cancelSession: () => 
    api.post('/cancel-session'),
};

export default api;
