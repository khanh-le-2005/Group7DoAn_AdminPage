import axios from 'axios';

// --- CẤU HÌNH AXIOS ---
const client = axios.create({
  baseURL: 'http://127.0.0.1:8000', 
  headers: { 'Content-Type': 'application/json' },
});

// 1. Tự động gửi Token đi
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 2. Tự động đá về Login nếu Token hết hạn (Thêm đoạn này vào)
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      // Dùng window.location để refresh lại state sạch sẽ
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
// -------------------------------------------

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

// --- LOGS ---
export const getSystemLogs = async () => {
  const response = await client.get('/logs');
  return response.data;
};

// --- NOTIFICATIONS (Phần bạn đang thiếu) ---
export const getNotifications = async () => {
  const response = await client.get('/notifications');
  return response.data;
};

export const sendNotification = async (data: any) => {
  const response = await client.post('/notifications', data);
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

// --- PLANS & PAYMENTS ---
export const getPlans = async () => {
  const response = await client.get('/plans');
  return response.data;
};

export const createPlan = async (data: any) => {
  const response = await client.post('/plans', data);
  return response.data;
};

export const getPayments = async () => {
  const response = await client.get('/payments');
  return response.data;
};

// Hàm này để bạn tự fake dữ liệu thanh toán nếu cần
export const createPayment = async (data: any) => {
  const response = await client.post('/payments', data);
  return response.data;
};

export default client;