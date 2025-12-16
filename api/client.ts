import axios from 'axios';

// 👇 SỬA QUAN TRỌNG: Dùng biến môi trường thay vì link cứng
// - Khi chạy ở máy cá nhân (dev): Nó sẽ dùng http://127.0.0.1:8000
// - Khi build lên server: Nó sẽ dùng link HTTPS từ file .env
const API_URL = import.meta.env.PROD 
  ? 'https://admin.internquangcao.site/api' 
  : 'http://127.0.0.1:8000';

const client = axios.create({
  baseURL: API_URL, 
  headers: { 'Content-Type': 'application/json' },
});

// 1. Tự động gửi Token đi kèm
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 2. Tự động đá về Login nếu Token hết hạn
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==========================================
// 👇 DANH SÁCH CÁC HÀM GỌI API 👇
// ==========================================

// --- CUSTOMERS ---
export const getCustomers = async () => {
  const response = await client.get('/customers');
  return response.data;
};

export const createCustomer = async (data: any) => {
  const response = await client.post('/customers', data);
  return response.data;
};

export const updateCustomer = async (id: string, data: any) => {
  const response = await client.put(`/customers/${id}`, data);
  return response.data;
};

export const deleteCustomer = async (id: string) => {
  const response = await client.delete(`/customers/${id}`);
  return response.data;
};

// --- SERVERS ---
export const getServers = async () => {
  const response = await client.get('/servers');
  return response.data;
};

export const createServer = async (data: any) => {
  const response = await client.post('/servers', data);
  return response.data;
};

// --- LOGS ---
export const getSystemLogs = async () => {
  const response = await client.get('/logs');
  return response.data;
};

// --- NOTIFICATIONS ---
export const getNotifications = async () => {
  const response = await client.get('/notifications');
  return response.data;
};

export const sendNotification = async (data: any) => {
  const response = await client.post('/notifications', data);
  return response.data;
};

// --- PLANS & PAYMENTS ---
export const getPlans = async () => {
  const response = await client.get('/plans');
  return response.data;
};

export const createPlan = async (data: any) => {
  const response = await client.post('/plans', data);
  return response.data;
};

export const updatePlan = async (id: string, data: any) => {
  const response = await client.put(`/plans/${id}`, data);
  return response.data;
};

export const deletePlan = async (id: string) => {
  const response = await client.delete(`/plans/${id}`);
  return response.data;
};

export const getPayments = async () => {
  const response = await client.get('/payments');
  return response.data;
};

export const createPayment = async (data: any) => {
  const response = await client.post('/payments', data);
  return response.data;
};

export const getContacts = async () => {
  const response = await client.get('/contacts');
  return response.data;
};

export default client;