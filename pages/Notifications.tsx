import React, { useState, useEffect } from 'react';
import { FaPaperPlane, FaBuilding, FaUser, FaEnvelope, FaSpinner, FaCheckCircle, FaHistory, FaAt, FaUserTag } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import { getNotifications, sendNotification } from '../api/client';

const Notifications: React.FC = () => {
  const location = useLocation();
  const [senderEmail, setSenderEmail] = useState('admin@company.com');
  // 👇 State mới: Email người nhận cụ thể
  const [specificEmail, setSpecificEmail] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState<'all' | 'enterprise' | 'user'>('all');
  const [isSending, setIsSending] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  const loadHistory = async () => {
    try {
      const data = await getNotifications();
      setHistory(data);
    } catch (error) {
      console.error("Lỗi tải lịch sử:", error);
    }
  };

  useEffect(() => {
    if (location.state) {
      const { prefillTitle, prefillMessage, targetUser, prefillEmail } = location.state as any;

      if (prefillTitle) setTitle(prefillTitle);
      if (prefillMessage) setMessage(prefillMessage);

      // Nếu có yêu cầu gửi cho User cụ thể
      if (targetUser) {
        setTarget(targetUser); // Tự chuyển sang tab "Người dùng"
      }
      if (prefillEmail) {
        setSpecificEmail(prefillEmail); // Tự điền email vào ô
      }
    }
  }, [location]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message || !senderEmail) return;

    // Nếu chọn User mà chưa nhập email cụ thể (và muốn bắt buộc nhập) thì chặn lại
    // Tuy nhiên ở đây mình để logic: Nếu nhập thì gửi riêng, ko nhập thì gửi hết user.

    setIsSending(true);

    try {
      const payload = {
        title,
        message,
        target,
        sender_email: senderEmail,
        // 👇 Gửi kèm email cụ thể (nếu có)
        specific_email: (target === 'user' && specificEmail) ? specificEmail : null,
        status: 'Đã gửi'
      };

      await sendNotification(payload);

      alert("✅ Đã gửi email thành công!");

      setTitle('');
      setMessage('');
      setSpecificEmail(''); // Reset email cụ thể
      loadHistory();

    } catch (error) {
      console.error(error);
      alert("❌ Gửi thất bại, vui lòng thử lại.");
    } finally {
      setIsSending(false);
    }
  };

  // Helper formats
  const formatDate = (dateString: string) => {
    try { return new Date(dateString).toLocaleString('vi-VN'); }
    catch { return dateString; }
  };

  const getTargetLabel = (item: any) => {
    // Hiển thị thông minh hơn trong lịch sử
    if (item.target === 'user' && item.specific_email) {
      return `Cá nhân: ${item.specific_email}`;
    }
    switch (item.target) {
      case 'enterprise': return 'Nhóm Doanh nghiệp';
      case 'user': return 'Nhóm Người dùng';
      default: return 'Toàn hệ thống';
    }
  };

  const getTargetIcon = (t: string) => {
    switch (t) {
      case 'enterprise': return <FaBuilding />;
      case 'user': return <FaUser />;
      default: return <FaEnvelope />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <FaEnvelope className="text-red-600" />
          Quản lý Email & Thông báo
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                <FaPaperPlane size={14} />
              </span>
              Soạn Email mới
            </h3>

            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email gửi đi (Admin)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <FaAt />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg outline-none bg-slate-50"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Gửi đến nhóm</label>
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" onClick={() => setTarget('all')} className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Tất cả</button>
                  <button type="button" onClick={() => setTarget('enterprise')} className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'enterprise' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Doanh nghiệp</button>
                  <button type="button" onClick={() => setTarget('user')} className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'user' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>Người dùng</button>
                </div>
              </div>

              {/* 👇 HIỂN THỊ Ô NHẬP EMAIL RIÊNG KHI CHỌN "NGƯỜI DÙNG" */}
              {target === 'user' && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email người nhận cụ thể (Tùy chọn)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <FaUserTag />
                    </div>
                    <input
                      type="email"
                      className="w-full pl-10 pr-4 py-2 border border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-indigo-50 transition-all"
                      placeholder="Nhập email khách hàng..."
                      value={specificEmail}
                      onChange={(e) => setSpecificEmail(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">*Để trống nếu muốn gửi cho TOÀN BỘ người dùng.</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề Email</label>
                <input
                  type="text" required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nội dung</label>
                <textarea
                  rows={6} required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button
                type="submit" disabled={isSending}
                className={`w-full py-3 flex items-center justify-center gap-2 font-bold rounded-lg shadow-md transition-all ${isSending ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg active:scale-[0.98]'}`}
              >
                {isSending ? <><FaSpinner className="animate-spin" /> Đang gửi...</> : <><FaPaperPlane /> Gửi Email</>}
              </button>
            </form>
          </div>
        </div>

        {/* History List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
            <FaHistory className="text-slate-500" /> Lịch sử gửi email ({history.length})
          </h3>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
              {history.map((item) => (
                <div key={item.id || item._id} className="p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${item.target === 'enterprise' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
                      {getTargetIcon(item.target)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-slate-800 text-base truncate pr-4">{item.title}</h4>
                        <span className="text-xs text-slate-400 whitespace-nowrap bg-slate-100 px-2 py-1 rounded-full">{formatDate(item.created_at || item.date)}</span>
                      </div>
                      <div className="text-xs text-slate-500 mb-1">Từ: <b>{item.sender_email}</b></div>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-2">{item.message}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                          Đến: {getTargetLabel(item)}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
                          <FaCheckCircle size={10} /> {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;