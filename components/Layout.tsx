import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FaHome, 
  FaUsers, 
  FaServer, 
  FaClipboardList, 
  FaCreditCard, 
  FaBell, 
  FaSignOutAlt, 
  FaBars,
  FaTimes
} from 'react-icons/fa';

const Layout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Tổng quan', icon: <FaHome /> },
    { path: '/customers', label: 'Khách hàng', icon: <FaUsers /> },
    { path: '/servers', label: 'Máy chủ & Thiết bị', icon: <FaServer /> },
    { path: '/plans-payments', label: 'Gói cước & Thanh toán', icon: <FaCreditCard /> },
    { path: '/logs', label: 'Nhật ký hệ thống', icon: <FaClipboardList /> },
    { path: '/notifications', label: 'Thông báo', icon: <FaBell /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-4 border-b border-slate-700 h-16">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            AdminPanel
          </span>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <FaTimes size={24} />
          </button>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                ${isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-700">
          <div className="flex items-center space-x-3 mb-4 px-2">
            {/* <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
              {user?.name.charAt(0)}
            </div> */}
          <div className="flex items-center space-x-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
              {/* Nếu có user thì lấy ký tự đầu, nếu không thì hiện chữ A */}
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                {/* Nếu có tên thì hiện, không thì hiện mặc định Administrator */}
                {user?.name || 'Administrator'}
              </p>
              <p className="text-xs text-slate-400">
                {/* Tương tự với email */}
                {user?.email || 'admin@company.com'}
              </p>
            </div>
          </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center space-x-2 w-full px-4 py-2 text-sm text-red-400 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-red-300 transition-colors"
          >
            <FaSignOutAlt />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-slate-200 lg:hidden">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="text-slate-600 hover:text-indigo-600 focus:outline-none"
          >
            <FaBars size={24} />
          </button>
          <span className="font-semibold text-slate-700">Trang Quản Trị</span>
          <div className="w-6"></div> {/* Spacer for centering */}
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;