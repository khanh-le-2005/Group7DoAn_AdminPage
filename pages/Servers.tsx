import React, { useEffect, useState } from 'react';
import { Server } from '../types';
import { FaHdd, FaMicrochip, FaMemory, FaNetworkWired, FaPlus, FaSpinner, FaServer, FaUserTie } from 'react-icons/fa';
import { getServers, createServer, getCustomers } from '../api/client';

// Component con hiển thị thẻ Server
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

      <div className="mb-4 bg-indigo-50 p-2 rounded-lg border border-indigo-100 flex items-center gap-2 text-sm text-indigo-800">
        <FaUserTie />
        <span className="font-medium truncate">
            {(server as any).owner_email || "Hệ thống (System)"}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-slate-600"><FaMicrochip /> CPU</span>
            <span className="font-medium text-slate-800">{server.cpuUsage}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className={`h-2 rounded-full transition-all duration-500 ${server.cpuUsage > 80 ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${server.cpuUsage}%` }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-slate-600"><FaMemory /> RAM</span>
            <span className="font-medium text-slate-800">{server.memoryUsage}%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className={`h-2 rounded-full transition-all duration-500 ${server.memoryUsage > 80 ? 'bg-red-500' : 'bg-cyan-500'}`} style={{ width: `${server.memoryUsage}%` }}></div>
          </div>
        </div>
        
        <div className="pt-3 border-t border-slate-100 text-xs text-slate-400 flex justify-between">
          <span>Vị trí: {server.location}</span>
        </div>
      </div>
    </div>
  );
};

const Servers: React.FC = () => {
  const [servers, setServers] = useState<Server[]>([]);
  const [customers, setCustomers] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState(''); // Thêm state lỗi để hiện ra màn hình
  
  const [formData, setFormData] = useState({
    name: '', ip: '', location: '', status: 'online', cpuUsage: 10, memoryUsage: 10, owner_email: ''
  });

  // 👇 HÀM LOAD DỮ LIỆU ĐÃ ĐƯỢC CẢI TIẾN
  const loadData = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      // Gọi API lấy Servers
      const serversData = await getServers();
      if (Array.isArray(serversData)) {
        setServers(serversData);
      } else {
        setServers([]);
      }

      // Gọi API lấy Customers (để vào dropdown)
      try {
        const customersData = await getCustomers();
        if (Array.isArray(customersData)) setCustomers(customersData);
      } catch (e) {
        console.warn("Lỗi tải khách hàng (không ảnh hưởng list server)");
      }

    } catch (error) {
      console.error("Lỗi tải dữ liệu:", error);
      setErrorMsg("Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại Backend.");
      setServers([]);
    } finally {
      // 👇 QUAN TRỌNG: Luôn tắt loading dù thành công hay thất bại
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...formData, owner_email: formData.owner_email || null };
      await createServer(payload);
      alert("✅ Thêm thiết bị thành công!");
      setIsModalOpen(false);
      setFormData({ name: '', ip: '', location: '', status: 'online', cpuUsage: 10, memoryUsage: 10, owner_email: '' });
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

      {/* 👇 HIỂN THỊ LỖI NẾU CÓ */}
      {errorMsg && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg border border-red-200">
            ⚠️ {errorMsg}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-10 text-slate-500 gap-2">
            <FaSpinner className="animate-spin" /> Đang tải dữ liệu...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servers.length > 0 ? (
                servers.map(server => (
                    <ServerCard key={(server as any).id || (server as any)._id} server={server} />
                ))
            ) : (
                <div className="col-span-full text-center py-10 text-slate-500 bg-white rounded-xl border border-dashed border-slate-300">
                    {!errorMsg && "Chưa có thiết bị nào. Hãy thêm mới!"}
                </div>
            )}
        </div>
      )}

      {/* MODAL THÊM MỚI (Giữ nguyên) */}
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

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Chủ sở hữu (Khách hàng)</label>
                <div className="relative">
                    <FaUserTie className="absolute left-3 top-3 text-slate-400" />
                    <select 
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg outline-none bg-white focus:ring-2 focus:ring-indigo-500"
                        value={formData.owner_email}
                        onChange={e => setFormData({...formData, owner_email: e.target.value})}
                    >
                        <option value="">-- Thuộc về Hệ thống (Không gán) --</option>
                        {customers.map((cus: any) => (
                            <option key={cus.id || cus._id} value={cus.email}>
                                {cus.name} ({cus.email})
                            </option>
                        ))}
                    </select>
                </div>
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