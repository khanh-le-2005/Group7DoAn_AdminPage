import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaExclamationTriangle, FaBell, FaSpinner } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';

const Logs: React.FC = () => {
  const [systemLogs, setSystemLogs] = useState<any[]>([]);
  const [securityAlarms, setSecurityAlarms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // Gọi song song 2 API: Log thường và Log AlienVault
      const [logsRes, alarmsRes] = await Promise.all([
        client.get('/logs'),
        client.get('/logs/security-alarms')
      ]);
      setSystemLogs(logsRes.data);
      setSecurityAlarms(alarmsRes.data);
    } catch (error) {
      console.error("Lỗi tải logs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Hàm xử lý khi bấm nút Cảnh báo
  const handleNotifyUser = (alarm: any) => {
    navigate('/notifications', { 
      state: { 
        prefillTitle: `⚠️ CẢNH BÁO BẢO MẬT: ${alarm.intent}`,
        prefillMessage: `Hệ thống phát hiện hành vi bất thường từ tài khoản của bạn.\n\nChi tiết:\n- Hành vi: ${alarm.intent}\n- IP Nguồn: ${alarm.source_ip}\n- Thời gian: ${alarm.timestamp}\n\nVui lòng liên hệ Admin để giải trình.`,
        
        // 👇 QUAN TRỌNG: Bắt buộc chọn nhóm 'user' và điền email cụ thể
        targetUser: 'user', 
        prefillEmail: alarm.email 
      } 
    });
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
        <FaShieldAlt className="text-indigo-600" /> Trung tâm giám sát An ninh (SOC)
      </h2>

      {/* PHẦN 1: CẢNH BÁO TỪ ALIENVAULT (QUAN TRỌNG) */}
      <section className="bg-red-50 border border-red-100 rounded-xl p-6">
        <h3 className="text-xl font-bold text-red-700 flex items-center gap-2 mb-4">
          <FaExclamationTriangle /> AlienVault Alarms (Insider Threats)
        </h3>
        
        {loading ? <FaSpinner className="animate-spin" /> : (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-red-100">
            <table className="w-full text-left">
              <thead className="bg-red-100 text-red-800">
                <tr>
                  <th className="p-3">Mức độ</th>
                  <th className="p-3">Hành vi phát hiện</th>
                  <th className="p-3">IP Nguồn</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {securityAlarms.map((alarm) => (
                  <tr key={alarm.id} className="border-b border-red-50 hover:bg-red-50/50">
                    <td className="p-3">
                      <span className="px-2 py-1 rounded text-xs font-bold bg-red-600 text-white uppercase">
                        {alarm.risk}
                      </span>
                    </td>
                    <td className="p-3 font-medium text-slate-800">{alarm.intent}</td>
                    <td className="p-3 font-mono text-sm">{alarm.source_ip}</td>
                    <td className="p-3 font-bold text-indigo-600">{alarm.username}</td>
                    <td className="p-3">
                      <button 
                        onClick={() => handleNotifyUser(alarm)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 shadow-sm transition-colors"
                      >
                        <FaBell size={12} /> Thông báo KH
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {securityAlarms.length === 0 && <p className="p-4 text-center text-slate-500">Hệ thống an toàn. Không có cảnh báo.</p>}
          </div>
        )}
      </section>

      {/* PHẦN 2: LOG HỆ THỐNG THÔNG THƯỜNG */}
      <section>
        <h3 className="text-lg font-bold text-slate-700 mb-4">Nhật ký hoạt động hệ thống</h3>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          {/* ... (Giữ nguyên bảng log cũ của bạn ở đây nếu muốn) ... */}
           <div className="p-4 text-center text-slate-500">
             (Danh sách log hệ thống thông thường...)
           </div>
        </div>
      </section>
    </div>
  );
};

export default Logs;