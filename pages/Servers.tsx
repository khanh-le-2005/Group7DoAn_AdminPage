import React from 'react';
import { Server } from '../types';
import { FaHdd, FaMicrochip, FaMemory, FaNetworkWired } from 'react-icons/fa';

const mockServers: Server[] = [
  { id: '1', name: 'Server-Alpha-01', ip: '192.168.1.10', status: 'online', cpuUsage: 45, memoryUsage: 60, location: 'HCM Data Center' },
  { id: '2', name: 'Server-Beta-02', ip: '192.168.1.11', status: 'online', cpuUsage: 78, memoryUsage: 85, location: 'Hanoi Data Center' },
  { id: '3', name: 'Storage-Backup', ip: '192.168.1.20', status: 'maintenance', cpuUsage: 10, memoryUsage: 20, location: 'HCM Data Center' },
  { id: '4', name: 'Gateway-Pro', ip: '10.0.0.1', status: 'offline', cpuUsage: 0, memoryUsage: 0, location: 'Danang Hub' },
];

const ServerCard: React.FC<{ server: Server }> = ({ server }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'maintenance': return 'bg-amber-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 relative overflow-hidden">
      <div className={`absolute top-0 left-0 w-1 h-full ${getStatusColor(server.status)}`}></div>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <FaHdd className="text-slate-400" />
            {server.name}
          </h3>
          <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
            <FaNetworkWired size={12} />
            {server.ip}
          </p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-bold text-white capitalize ${getStatusColor(server.status)}`}>
          {server.status}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-slate-600"><FaMicrochip /> CPU</span>
            <span className="font-medium text-slate-800">{server.cpuUsage}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${server.cpuUsage > 80 ? 'bg-red-500' : 'bg-indigo-500'}`} 
              style={{ width: `${server.cpuUsage}%` }}
            ></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-slate-600"><FaMemory /> RAM</span>
            <span className="font-medium text-slate-800">{server.memoryUsage}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${server.memoryUsage > 80 ? 'bg-red-500' : 'bg-cyan-500'}`} 
              style={{ width: `${server.memoryUsage}%` }}
            ></div>
          </div>
        </div>
        
        <div className="pt-3 border-t border-slate-100 text-xs text-slate-400">
          Vị trí: {server.location}
        </div>
      </div>
    </div>
  );
};

const Servers: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Quản trị Máy Chủ & Thiết bị</h2>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm">
          Thêm thiết bị mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockServers.map(server => (
          <ServerCard key={server.id} server={server} />
        ))}
      </div>
    </div>
  );
};

export default Servers;