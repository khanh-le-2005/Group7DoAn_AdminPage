import React, { useEffect, useState } from 'react';
import { Server } from '../types';
import { FaHdd, FaMicrochip, FaMemory, FaNetworkWired, FaPlus, FaSpinner, FaServer } from 'react-icons/fa';
// 👇 Import API
import { getServers, createServer } from '../api/client';

// Component con hiển thị thẻ Server (Giữ nguyên giao diện của bạn)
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
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 relative overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-md">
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
  const [servers, setServers] = useState<Server[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State form thêm mới
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    location: '',
    status: 'online',
    cpuUsage: 10,
    memoryUsage: 10
  });

  // 1. Load dữ liệu thật
  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getServers();
      setServers(data);
    } catch (error) {
      console.error("Lỗi tải servers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 2. Xử lý thêm mới
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createServer(formData);
      alert("✅ Thêm thiết bị thành công!");
      setIsModalOpen(false);
      setFormData({ name: '', ip: '', location: '', status: 'online', cpuUsage: 10, memoryUsage: 10 });
      loadData();
    } catch (error) {
      alert("❌ Lỗi khi thêm thiết bị");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <FaServer /> Quản trị Máy Chủ & Thiết bị
        </h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm flex items-center gap-2"
        >
          <FaPlus size={12}/> Thêm thiết bị mới
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-10 text-slate-500 gap-2">
            <FaSpinner className="animate-spin" /> Đang tải danh sách server...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servers.length > 0 ? (
                servers.map(server => (
                    // Dùng _id hoặc id làm key
                    <ServerCard key={(server as any).id || (server as any)._id} server={server} />
                ))
            ) : (
                <div className="col-span-full text-center py-10 text-slate-500 bg-white rounded-xl border border-dashed border-slate-300">
                    Chưa có thiết bị nào. Hãy thêm mới!
                </div>
            )}
        </div>
      )}

      {/* MODAL THÊM MỚI */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">Thêm Server mới</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tên Server</label>
                <input 
                  type="text" required placeholder="VD: Server-Alpha-01"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Địa chỉ IP</label>
                    <input 
                    type="text" required placeholder="192.168.1.X"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.ip}
                    onChange={e => setFormData({...formData, ip: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                    <select 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white"
                        value={formData.status}
                        onChange={e => setFormData({...formData, status: e.target.value})}
                    >
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                        <option value="maintenance">Bảo trì</option>
                    </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Vị trí (Data Center)</label>
                <input 
                  type="text" required placeholder="VD: HCM Data Center"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.location}
                  onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>

              {/* Giả lập thông số CPU/RAM ban đầu */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CPU Usage (%)</label>
                    <input 
                    type="number" min="0" max="100"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    value={formData.cpuUsage}
                    onChange={e => setFormData({...formData, cpuUsage: Number(e.target.value)})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">RAM Usage (%)</label>
                    <input 
                    type="number" min="0" max="100"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    value={formData.memoryUsage}
                    onChange={e => setFormData({...formData, memoryUsage: Number(e.target.value)})}
                    />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Lưu thiết bị</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Servers;