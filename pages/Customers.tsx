import React, { useState, useEffect } from 'react';
import { FaPlus, FaSearch, FaEdit, FaTrash, FaMobileAlt, FaSpinner, FaUserTag } from 'react-icons/fa';
import { User } from '../types';
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from '../api/client';

const Customers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({});

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getCustomers();
      setUsers(data);
    } catch (error) {
      console.error("Lỗi tải danh sách:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredUsers = users.filter(user => 
    (user.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
    (user.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (user.phone && user.phone.includes(searchTerm))
  );

  const handleDelete = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
      try {
        await deleteCustomer(id);
        await loadData();
        alert("Đã xóa thành công!");
      } catch (error) {
        alert("Lỗi khi xóa khách hàng!");
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (formData.id) {
        // Edit
        await updateCustomer(formData.id, formData);
        alert("Cập nhật thành công!");
      } else {
        // Add new
        const newUserPayload = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          plan: formData.plan || 'Basic',
          status: 'active',
          // 👇 SỬA LOGIC: Lấy role từ form, nếu không chọn thì mặc định là 'user'
          role: formData.role || 'user' 
        };
        await createCustomer(newUserPayload);
        alert("Thêm mới thành công!");
      }

      setIsModalOpen(false);
      setFormData({});
      await loadData();

    } catch (error: any) {
      console.error(error);
      alert("Lỗi: " + (error.response?.data?.detail || "Không thể lưu dữ liệu"));
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (user: User) => {
    setFormData(user);
    setIsModalOpen(true);
  };

  // 👇 Helper: Hiển thị Badge Role cho đẹp
  const getRoleBadge = (role?: string) => {
    switch(role) {
      case 'enterprise':
        return <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-700 border border-purple-200">Doanh nghiệp</span>;
      case 'admin':
        return <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">Admin</span>;
      default:
        return <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">Người dùng</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Quản lý Khách hàng Mobile</h2>
        <button 
          onClick={() => { setFormData({}); setIsModalOpen(true); }}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <FaPlus size={14} />
          <span>Thêm tài khoản</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2 max-w-md">
        <FaSearch className="text-slate-400" />
        <input 
          type="text" 
          placeholder="Tìm kiếm theo tên, email, sđt..." 
          className="w-full outline-none text-slate-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500 flex items-center justify-center gap-2">
            <FaSpinner className="animate-spin" /> Đang tải dữ liệu từ Server...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm uppercase tracking-wider">
                  <th className="px-6 py-4 font-medium">Khách hàng</th>
                  <th className="px-6 py-4 font-medium">Liên hệ</th>
                  {/* 👇 THÊM CỘT VAI TRÒ */}
                  <th className="px-6 py-4 font-medium">Vai trò</th> 
                  <th className="px-6 py-4 font-medium">Gói cước</th>
                  <th className="px-6 py-4 font-medium">Trạng thái</th>
                  <th className="px-6 py-4 font-medium text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((user) => (
                  <tr key={user.id || (user as any)._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                          {user.name ? user.name.charAt(0).toUpperCase() : '?'}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{user.name}</p>
                          <p className="text-sm text-slate-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                         <FaMobileAlt className="text-slate-400" />
                         {user.phone || 'N/A'}
                      </div>
                    </td>
                    
                    {/* 👇 HIỂN THỊ DỮ LIỆU VAI TRÒ */}
                    <td className="px-6 py-4">
                      {getRoleBadge(user.role)}
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {user.plan || 'Basic'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.status === 'active' ? 'Hoạt động' : 'Đã khóa'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => openEdit(user)}
                          className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"
                        >
                          <FaEdit />
                        </button>
                        <button 
                          onClick={() => handleDelete(user.id || (user as any)._id)}
                          className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">{formData.id ? 'Sửa thông tin' : 'Thêm khách hàng mới'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên</label>
                <input 
                  type="text" required
                  value={formData.name || ''}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input 
                    type="email" required
                    value={formData.email || ''}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Số điện thoại</label>
                  <input 
                    type="tel"
                    value={formData.phone || ''}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              {/* 👇 THÊM Ô CHỌN VAI TRÒ VÀ GÓI CƯỚC */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Vai trò (Role)</label>
                    <div className="relative">
                        <FaUserTag className="absolute left-3 top-3 text-slate-400" />
                        <select 
                        value={formData.role || 'user'}
                        onChange={e => setFormData({...formData, role: e.target.value})}
                        className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                        >
                        <option value="user">Người dùng</option>
                        <option value="enterprise">Doanh nghiệp</option>
                        {/* <option value="admin">Admin</option> */}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gói cước</label>
                    <select 
                    value={formData.plan || 'Basic'}
                    onChange={e => setFormData({...formData, plan: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    >
                    <option value="Basic">Basic</option>
                    <option value="Pro">Pro</option>
                    <option value="VIP">VIP</option>
                    </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Hủy
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className={`px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 ${loading ? 'opacity-70' : ''}`}
                >
                  {loading ? 'Đang lưu...' : 'Lưu thông tin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;