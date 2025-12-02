import React, { useState } from 'react';
import { FaPaperPlane, FaBuilding, FaUser, FaEnvelope, FaSpinner, FaCheckCircle, FaHistory, FaAt } from 'react-icons/fa';

const Notifications: React.FC = () => {
  const [senderEmail, setSenderEmail] = useState('admin@gmail.com');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState<'all' | 'enterprise' | 'user'>('all');
  const [isSending, setIsSending] = useState(false);
  const [history, setHistory] = useState([
    { id: 1, title: 'Bảo trì hệ thống', target: 'all', date: '2023-10-25 08:00', status: 'Đã gửi email', content: 'Hệ thống sẽ tiến hành bảo trì nâng cấp server định kỳ vào lúc 0h00...', sender: 'admin@gmail.com' },
    { id: 2, title: 'Khuyến mãi Gói VIP', target: 'user', date: '2023-10-20 14:30', status: 'Đã gửi email', content: 'Ưu đãi đặc biệt giảm 50% cho gói VIP dành cho khách hàng thân thiết...', sender: 'marketing@admin.com' },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message || !senderEmail) return;
    
    setIsSending(true);

    try {
      // Giả lập gửi email (Mock)
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newNotif = {
        id: Date.now(),
        title,
        target,
        date: new Date().toLocaleString(),
        status: 'Đã gửi email',
        content: message,
        sender: senderEmail
      };
      
      setHistory([newNotif, ...history]);
      setTitle('');
      setMessage('');
      alert("Đã gửi email giả lập thành công!");
    } catch (error) {
      console.error(error);
      alert("Gửi email thất bại.");
    } finally {
      setIsSending(false);
    }
  };

  const getTargetLabel = (t: string) => {
    switch(t) {
      case 'enterprise': return 'Doanh nghiệp';
      case 'user': return 'Người dùng';
      default: return 'Toàn hệ thống';
    }
  };

  const getTargetIcon = (t: string) => {
    switch(t) {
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
        {/* Send Email Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                <FaPaperPlane size={14} />
              </span>
              Soạn Email mới
            </h3>

            <form onSubmit={handleSend} className="space-y-4">
              {/* Sender Email Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email gửi đi</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <FaAt />
                  </div>
                  <input 
                    type="email" 
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-slate-50"
                    placeholder="VD: admin@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    required
                    disabled={isSending}
                  />
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <FaCheckCircle className="text-blue-500" size={10} /> Chế độ giả lập (No Backend)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Gửi đến nhóm</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setTarget('all')}
                    className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'all' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                  >
                    Tất cả
                  </button>
                  <button
                    type="button"
                    onClick={() => setTarget('enterprise')}
                    className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'enterprise' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                  >
                    Doanh nghiệp
                  </button>
                  <button
                    type="button"
                    onClick={() => setTarget('user')}
                    className={`py-2 px-1 text-xs sm:text-sm rounded-lg border font-medium transition-all ${target === 'user' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                  >
                    Người dùng
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề Email</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="Nhập tiêu đề..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  disabled={isSending}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nội dung</label>
                <textarea 
                  rows={6}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
                  placeholder="Nhập nội dung email..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={isSending}
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSending}
                className={`w-full py-3 flex items-center justify-center gap-2 font-bold rounded-lg shadow-md transition-all
                  ${isSending 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200' 
                    : 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:shadow-lg hover:from-red-500 hover:to-red-400 active:scale-[0.98]'}
                `}
              >
                {isSending ? (
                  <>
                    <FaSpinner className="animate-spin" /> Đang gửi...
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Gửi Email
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* History List */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
            <FaHistory className="text-slate-500" />
            Lịch sử gửi email
          </h3>
          
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="divide-y divide-slate-100">
              {history.map((item) => (
                <div key={item.id} className="p-5 hover:bg-slate-50 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
                      item.target === 'enterprise' ? 'bg-amber-100 text-amber-600' : 
                      item.target === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                    }`}>
                      {getTargetIcon(item.target)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-slate-800 text-base truncate pr-4">{item.title}</h4>
                        <span className="text-xs text-slate-400 whitespace-nowrap bg-slate-100 px-2 py-1 rounded-full">{item.date}</span>
                      </div>
                      
                      {/* Sender Info in History */}
                      <div className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                        Từ: <span className="font-medium text-slate-700">{item.sender}</span>
                      </div>

                      <p className="text-sm text-slate-600 line-clamp-2 mb-2">{item.content}</p>
                      
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                             Đến: {getTargetLabel(item.target)}
                          </span>
                          <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
                            <FaCheckCircle size={10} /> {item.status}
                          </span>
                        </div>
                        <button className="text-xs font-medium text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity hover:underline">
                          Xem chi tiết
                        </button>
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