import React, { useState } from 'react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 👇 LẤY URL TỪ BIẾN MÔI TRƯỜNG (Để tự động nhận HTTPS)
  // Nếu không có biến môi trường thì dùng đường dẫn HTTPS cứng
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://admin.internquangcao.site/api';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      console.log('🚀 Starting login...');
      
      // 👇 Dùng URLSearchParams để an toàn hơn
      const formData = new URLSearchParams();
      formData.append('username', email);
      formData.append('password', password);

      // 👇 GỌI VÀO ĐƯỜNG DẪN HTTPS (Đã qua Nginx Proxy)
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData
      });

      console.log('📨 Response status:', response.status);
      
      const data = await response.json();
      console.log('📦 Response data:', data);

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed');
      }

      // Lưu token
      localStorage.setItem('access_token', data.access_token);
      console.log('💾 Token saved to localStorage');
      
      // Redirect
      console.log('🔄 Redirecting to dashboard...');
      window.location.href = '/dashboard';
      
    } catch (err: any) {
      console.error('💥 Login error:', err);
      setError(err.message || 'Đăng nhập thất bại. Kiểm tra kết nối!');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Đăng Nhập</h1>
          <p className="text-slate-500 mt-2">Hệ thống quản trị Admin Panel</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Tên đăng nhập
            </label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="admin"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Đang xử lý...' : 'Đăng nhập'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Tài khoản mặc định:</p>
          <p className="font-mono mt-1">admin / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;