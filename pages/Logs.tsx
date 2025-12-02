import React, { useState } from 'react';
import { SystemLog } from '../types';
import { FaFilter, FaDownload } from 'react-icons/fa';

const mockLogs: SystemLog[] = [
  { id: '1', timestamp: '2023-10-27 10:30:00', level: 'error', source: 'AuthService', message: 'Failed login attempt from IP 112.33.22.11' },
  { id: '2', timestamp: '2023-10-27 10:28:15', level: 'info', source: 'PaymentGateway', message: 'Transaction TXN-123456 completed successfully' },
  { id: '3', timestamp: '2023-10-27 10:25:00', level: 'warning', source: 'Server-Beta-02', message: 'CPU usage exceeded 80% threshold' },
  { id: '4', timestamp: '2023-10-27 10:15:00', level: 'info', source: 'UserMgmt', message: 'New user registered: vana@gmail.com' },
  { id: '5', timestamp: '2023-10-27 09:50:22', level: 'error', source: 'Database', message: 'Connection timeout exceeded' },
  { id: '6', timestamp: '2023-10-27 09:45:00', level: 'info', source: 'System', message: 'Scheduled backup completed' },
];

const Logs: React.FC = () => {
  const [filterLevel, setFilterLevel] = useState<string>('all');

  const filteredLogs = filterLevel === 'all' 
    ? mockLogs 
    : mockLogs.filter(log => log.level === filterLevel);

  const getLevelBadge = (level: string) => {
    switch(level) {
      case 'error': return <span className="px-2 py-1 rounded text-xs font-bold bg-red-100 text-red-700 border border-red-200">ERROR</span>;
      case 'warning': return <span className="px-2 py-1 rounded text-xs font-bold bg-amber-100 text-amber-700 border border-amber-200">WARNING</span>;
      default: return <span className="px-2 py-1 rounded text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200">INFO</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Nhật ký Hệ thống (Logs)</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
          <FaDownload /> Xuất Log
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex gap-4 items-center">
          <FaFilter className="text-slate-400" />
          <select 
            className="bg-transparent font-medium text-slate-700 outline-none cursor-pointer"
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
          >
            <option value="all">Tất cả mức độ</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500">
                <th className="px-6 py-3 font-medium border-b border-slate-100">Thời gian</th>
                <th className="px-6 py-3 font-medium border-b border-slate-100">Mức độ</th>
                <th className="px-6 py-3 font-medium border-b border-slate-100">Nguồn</th>
                <th className="px-6 py-3 font-medium border-b border-slate-100">Nội dung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 text-slate-600 whitespace-nowrap">{log.timestamp}</td>
                  <td className="px-6 py-3">{getLevelBadge(log.level)}</td>
                  <td className="px-6 py-3 text-indigo-600 font-medium">{log.source}</td>
                  <td className="px-6 py-3 text-slate-700">{log.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Logs;