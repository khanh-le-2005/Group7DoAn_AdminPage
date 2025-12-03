import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';
import Servers from './pages/Servers';
import Logs from './pages/Logs';
import PlansPayments from './pages/PlansPayments';
import Notifications from './pages/Notifications';

// 👇 1. Tạo component bảo vệ đơn giản trực tiếp tại đây để tránh lỗi logic bên ngoài
const SimpleProtectedRoute = () => {
  // Kiểm tra trực tiếp trong LocalStorage
  const token = localStorage.getItem('access_token');
  
  // Nếu có token -> Cho đi tiếp (Outlet), nếu không -> Đá về login
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

const App: React.FC = () => {
  return (
    // 👇 2. Đổi HashRouter thành BrowserRouter để khớp với Console của bạn
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Route công khai */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth/login" element={<Navigate to="/login" />} /> {/* Phòng hờ bạn gõ nhầm */}

          {/* Route được bảo vệ */}
          <Route element={<SimpleProtectedRoute />}>
            <Route element={<Layout />}>
              {/* Nếu vào trang chủ "/" thì nhảy sang dashboard */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/servers" element={<Servers />} />
              <Route path="/logs" element={<Logs />} />
              <Route path="/plans-payments" element={<PlansPayments />} />
              <Route path="/notifications" element={<Notifications />} />
            </Route>
          </Route>

          {/* Route không tìm thấy -> Về login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;