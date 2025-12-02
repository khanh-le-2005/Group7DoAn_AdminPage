import React from 'react';
import { FaUsers, FaServer, FaMoneyBillWave, FaExclamationTriangle } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'T2', users: 400, revenue: 2400 },
  { name: 'T3', users: 300, revenue: 1398 },
  { name: 'T4', users: 200, revenue: 9800 },
  { name: 'T5', users: 278, revenue: 3908 },
  { name: 'T6', users: 189, revenue: 4800 },
  { name: 'T7', users: 239, revenue: 3800 },
  { name: 'CN', users: 349, revenue: 4300 },
];

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string; trend: string }> = ({ title, value, icon, color, trend }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
        <p className={`text-xs mt-2 font-medium ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
          {trend} so với tháng trước
        </p>
      </div>
      <div className={`p-3 rounded-lg ${color} text-white`}>
        {icon}
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">Tổng quan hệ thống</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Tổng Khách Hàng" 
          value="1,234" 
          icon={<FaUsers size={20} />} 
          color="bg-blue-500" 
          trend="+12.5%" 
        />
        <StatCard 
          title="Máy Chủ Hoạt Động" 
          value="48/50" 
          icon={<FaServer size={20} />} 
          color="bg-green-500" 
          trend="+2" 
        />
        <StatCard 
          title="Doanh Thu Tháng" 
          value="156.4M đ" 
          icon={<FaMoneyBillWave size={20} />} 
          color="bg-indigo-500" 
          trend="+8.2%" 
        />
        <StatCard 
          title="Cảnh Báo Hệ Thống" 
          value="3" 
          icon={<FaExclamationTriangle size={20} />} 
          color="bg-amber-500" 
          trend="-2" 
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Lượng truy cập tuần qua</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="users" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Doanh thu (VND)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;