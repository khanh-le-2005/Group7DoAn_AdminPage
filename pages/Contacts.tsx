import React, { useEffect, useState } from 'react';
import { FaEnvelopeOpenText, FaSpinner, FaClock } from 'react-icons/fa';
import { getContacts } from '../api/client';

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getContacts();
        if (Array.isArray(data)) {
          setContacts(data);
        } else {
          setContacts([]);
        }
      } catch (error) {
        console.error("Lỗi tải tin nhắn:", error);
        setContacts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
        <FaEnvelopeOpenText className="text-indigo-600" /> Hộp thư Hỗ trợ & Liên hệ
      </h2>

      {loading ? (
        <div className="flex justify-center p-10">
          <FaSpinner className="animate-spin text-2xl text-indigo-600" />
        </div>
      ) : (
        <div className="grid gap-4">
          {contacts.length > 0 ? contacts.map((c) => (
            <div key={c.id || c._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                        {(c.name || 'U').charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800">{c.name}</h4>
                        <p className="text-sm text-slate-500">{c.email}</p>
                    </div>
                </div>
                <span className="text-xs text-slate-400 flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                    <FaClock /> {c.created_at ? new Date(c.created_at).toLocaleString('vi-VN') : 'N/A'}
                </span>
              </div>
              <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200 text-slate-700">
                {c.message}
              </div>
            </div>
          )) : (
            <div className="text-center py-10 text-slate-500 bg-white rounded-xl border border-dashed">
              Chưa có tin nhắn liên hệ nào.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Contacts;