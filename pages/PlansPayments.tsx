import React, { useState, useEffect } from 'react';
import { Plan, Payment } from '../types';
import { FaCheck, FaHistory, FaPlus, FaSpinner, FaCreditCard } from 'react-icons/fa';
// 👇 Import API
import { getPlans, getPayments, createPlan, createPayment } from '../api/client';

const PlansPayments: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State form thêm gói cước
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    currency: 'VND',
    duration: 'tháng',
    featuresString: '' // Nhập tính năng ngăn cách bởi dấu phẩy
  });

  // 1. Load dữ liệu
  const loadData = async () => {
    setLoading(true);
    try {
      // Gọi song song cả 2 API
      const [plansData, paymentsData] = await Promise.all([
        getPlans(),
        getPayments()
      ]);
      setPlans(plansData);
      setPayments(paymentsData);
    } catch (error) {
      console.error("Lỗi tải dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 2. Xử lý tạo gói cước mới
  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        // Tách chuỗi tính năng thành mảng
        features: formData.featuresString.split(',').map(s => s.trim()).filter(s => s)
      };
      
      await createPlan(payload);
      alert("✅ Tạo gói cước thành công!");
      setIsModalOpen(false);
      setFormData({ name: '', price: 0, currency: 'VND', duration: 'tháng', featuresString: '' });
      loadData(); // Load lại
    } catch (error) {
      alert("Lỗi khi tạo gói cước");
    }
  };

  // 3. Hàm giả lập tạo thanh toán (Để test lịch sử)
  const handleFakePayment = async () => {
    const fakeData = {
      customer_name: `Khách hàng Test ${Math.floor(Math.random() * 100)}`,
      amount: [50000, 120000, 500000][Math.floor(Math.random() * 3)],
      method: ['Momo', 'Banking', 'Credit Card'][Math.floor(Math.random() * 3)],
      status: 'completed',
      date: new Date().toISOString().split('T')[0],
      invoice_id: `INV-${Date.now().toString().slice(-6)}`
    };
    await createPayment(fakeData);
    loadData();
  };

  return (
    <div className="space-y-8">
      
      {/* Plans Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Quản trị Gói cước</h2>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm"
          >
            <FaPlus size={12}/> Tạo gói cước mới
          </button>
        </div>

        {loading ? (
            <div className="text-center py-10"><FaSpinner className="animate-spin inline" /> Đang tải...</div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.length > 0 ? plans.map((plan: any) => (
                <div key={plan.id || plan._id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col transition-transform hover:-translate-y-1">
                <h3 className="text-lg font-bold text-slate-800">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                    <span className="text-3xl font-extrabold text-indigo-600">{plan.price?.toLocaleString()}</span>
                    <span className="ml-1 text-slate-500 font-medium">đ / {plan.duration}</span>
                </div>
                <ul className="mt-6 space-y-3 flex-1">
                    {plan.features?.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                        <FaCheck className="text-green-500 mt-1 mr-2 flex-shrink-0" size={12} />
                        {feature}
                    </li>
                    ))}
                </ul>
                <button className="mt-8 w-full py-2 bg-slate-50 hover:bg-slate-100 text-indigo-600 font-semibold rounded-lg transition-colors border border-slate-200">
                    Chỉnh sửa
                </button>
                </div>
            )) : (
                <div className="col-span-3 text-center py-8 text-slate-500 border border-dashed rounded-lg">Chưa có gói cước nào.</div>
            )}
            </div>
        )}
      </section>

      {/* Payments Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <FaHistory className="text-slate-400" size={24} />
                <h2 className="text-2xl font-bold text-slate-800">Lịch sử Thanh toán</h2>
            </div>
            {/* Nút test để sinh dữ liệu giả */}
            <button onClick={handleFakePayment} className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                <FaCreditCard /> + Test GD
            </button>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-sm">
                  <th className="px-6 py-4 font-medium">Mã HĐ</th>
                  <th className="px-6 py-4 font-medium">Khách hàng</th>
                  <th className="px-6 py-4 font-medium">Số tiền</th>
                  <th className="px-6 py-4 font-medium">Phương thức</th>
                  <th className="px-6 py-4 font-medium">Ngày</th>
                  <th className="px-6 py-4 font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.length > 0 ? payments.map((pay: any) => (
                  <tr key={pay.id || pay._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-slate-500">#{pay.invoice_id || pay.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{pay.customer_name || pay.customerName}</td>
                    <td className="px-6 py-4 text-slate-700">{pay.amount?.toLocaleString()} đ</td>
                    <td className="px-6 py-4 text-slate-600">{pay.method}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{pay.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                        pay.status === 'completed' ? 'bg-green-100 text-green-800' : 
                        pay.status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {pay.status === 'completed' ? 'Thành công' : 'Thất bại'}
                      </span>
                    </td>
                  </tr>
                )) : (
                    <tr><td colSpan={6} className="text-center py-6 text-slate-500">Chưa có giao dịch nào</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MODAL THÊM GÓI CƯỚC */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">Tạo Gói Cước Mới</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            
            <form onSubmit={handleCreatePlan} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tên gói cước</label>
                <input 
                  type="text" required placeholder="VD: Premium Plan"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Giá (VNĐ)</label>
                    <input 
                    type="number" required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Chu kỳ</label>
                    <select 
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none bg-white"
                        value={formData.duration}
                        onChange={e => setFormData({...formData, duration: e.target.value})}
                    >
                        <option value="tháng">Tháng</option>
                        <option value="năm">Năm</option>
                    </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Các tính năng (Ngăn cách bằng dấu phẩy)</label>
                <textarea 
                  rows={3} required placeholder="VD: 30GB Data, Gọi miễn phí, Hỗ trợ 24/7..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  value={formData.featuresString}
                  onChange={e => setFormData({...formData, featuresString: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Hủy</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Lưu gói cước</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default PlansPayments;