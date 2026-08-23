'use client';

import { useEffect, useState } from 'react';

interface Inquiry {
  id: string;
  fullName: string;
  company: string;
  country: string;
  email: string;
  phone?: string | null;
  productName?: string | null;
  quantity?: string | null;
  message: string;
  status: string;
  internalNote?: string | null;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchInquiries = async () => {
    try {
      const res = await fetch('/api/inquiries');
      if (res.ok) {
        const data = await res.json();
        setInquiries(data);
      }
    } catch (err) {
      console.error('Failed to fetch inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevents opening modal when clicking Delete
    if (!confirm('Are you sure you want to delete this inquiry?')) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
        if (selectedInquiry?.id === id) setSelectedInquiry(null);
      } else {
        alert('Failed to delete inquiry');
      }
    } catch (error) {
      alert('Error deleting inquiry');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500 font-medium">Loading inquiries...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inquiries & Quotes</h1>
          <p className="text-sm text-slate-500">Click any row to view full details and message.</p>
        </div>
      </div>

      {inquiries.length === 0 ? (
        <div className="p-8 text-center bg-white border border-slate-200 rounded-xl text-slate-500">
          No inquiries found.
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-xs font-semibold">
              <tr>
                <th className="p-4">Sender</th>
                <th className="p-4">Location</th>
                <th className="p-4">Product / Qty</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inquiries.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelectedInquiry(item)}
                  className="hover:bg-slate-50 cursor-pointer transition"
                >
                  <td className="p-4">
                    <div className="font-semibold text-slate-900">{item.fullName}</div>
                    <div className="text-xs text-slate-500">{item.email}</div>
                    <div className="text-xs text-slate-400 font-medium">{item.company}</div>
                  </td>
                  <td className="p-4 text-slate-700 font-medium">
                    {item.country || 'N/A'}
                  </td>
                  <td className="p-4 text-slate-700">
                    <div className="font-medium text-slate-900">
                      {item.productName || 'General Inquiry'}
                    </div>
                    {item.quantity && (
                      <div className="text-xs text-slate-500">Qty: {item.quantity}</div>
                    )}
                  </td>
                  <td className="p-4 text-xs text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInquiry(item);
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
                    >
                      View
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      disabled={deletingId === item.id}
                      className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition disabled:opacity-50"
                    >
                      {deletingId === item.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Details Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Inquiry Details</h2>
                <p className="text-xs text-slate-500">
                  Received on {new Date(selectedInquiry.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase">
                    Full Name
                  </label>
                  <p className="font-semibold text-slate-800">{selectedInquiry.fullName}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase">
                    Email
                  </label>
                  <p className="font-semibold text-slate-800">{selectedInquiry.email}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase">
                    Company
                  </label>
                  <p className="font-semibold text-slate-800">{selectedInquiry.company}</p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-400 uppercase">
                    Country
                  </label>
                  <p className="font-semibold text-slate-800">{selectedInquiry.country}</p>
                </div>
                {selectedInquiry.phone && (
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">
                      Phone
                    </label>
                    <p className="font-semibold text-slate-800">{selectedInquiry.phone}</p>
                  </div>
                )}
                {selectedInquiry.productName && (
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">
                      Product Requested
                    </label>
                    <p className="font-semibold text-amber-700">
                      {selectedInquiry.productName}
                    </p>
                  </div>
                )}
                {selectedInquiry.quantity && (
                  <div>
                    <label className="text-xs font-semibold text-slate-400 uppercase">
                      Quantity
                    </label>
                    <p className="font-semibold text-slate-800">{selectedInquiry.quantity}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">
                  Message
                </label>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                  {selectedInquiry.message}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-2 justify-between items-center">
              <div className="flex gap-2">
                {/* 1. Gmail Web Link */}
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${selectedInquiry.email}&su=${encodeURIComponent(
                    `Re: Inquiry for ${selectedInquiry.productName || 'Export Products'}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
                >
                  Reply via Gmail
                </a>

                {/* 2. Standard Mailto Fallback */}
                <a
                  href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(
                    `Re: Inquiry for ${selectedInquiry.productName || 'Export Products'}`
                  )}`}
                  className="px-3 py-2 text-xs font-semibold bg-slate-700 hover:bg-slate-800 text-white rounded-lg transition"
                >
                  Mail App
                </a>

                {/* 3. Copy Email to Clipboard */}
                <button
                  onClick={() => handleCopyEmail(selectedInquiry.email)}
                  className="px-3 py-2 text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg transition"
                >
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>

              <button
                onClick={() => setSelectedInquiry(null)}
                className="px-4 py-2 text-xs font-semibold bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}