import React from 'react';
import { Plan, Payment } from '../types';
import { FaCheck, FaHistory } from 'react-icons/fa';

const mockPlans: Plan[] = [
  { id: '1', name: 'Basic Mobile', price: 50000, currency: 'VND', duration: 'tháng', features: ['10GB Data', '100 phút gọi', 'SMS miễn phí'] },
  { id: '2', name: 'Pro Mobile', price: 120000, currency: 'VND', duration: 'tháng', features: ['30GB Data', 'Gọi miễn phí nội mạng', '200 phút ngoại mạng'] },
  { id: '3', name: 'VIP Enterprise', price: 500000, currency: 'VND', duration: 'tháng', features: ['Data không giới hạn', 'Roaming quốc tế', 'Hỗ trợ 24/7 VIP'] },
];

const mockPayments: Payment[] = [
  { id: 'INV-001', customerName: 'Nguyễn Văn A', amount: 50000, date: '2023-10-27', status: 'completed', method: 'Momo' },
  { id: 'INV-002', customerName: 'Trần Thị B', amount: 120000, date: '2023-10-26', status: 'completed', method: 'Bank Transfer' },
  { id: 'INV-003', customerName: 'Lê Văn C', amount: 500000, date: '2023-10-26', status: 'failed', method: 'Credit Card' },
];

const PlansPayments: React.FC = () => {
  return (
    <div className="space-y-8">
      
      {/* Plans Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Quản trị Gói cước</h2>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm">
            Tạo gói cước mới
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockPlans.map(plan => (
            <div key={plan.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
              <h3 className="text-lg font-bold text-slate-800">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-extrabold text-indigo-600">{plan.price.toLocaleString()}</span>
                <span className="ml-1 text-slate-500 font-medium">đ / {plan.duration}</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature, idx) => (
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
          ))}
        </div>
      </section>

      {/* Payments Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <FaHistory className="text-slate-400" size={24} />
          <h2 className="text-2xl font-bold text-slate-800">Lịch sử Thanh toán</h2>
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
                {mockPayments.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-slate-500">#{pay.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{pay.customerName}</td>
                    <td className="px-6 py-4 text-slate-700">{pay.amount.toLocaleString()} đ</td>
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PlansPayments;