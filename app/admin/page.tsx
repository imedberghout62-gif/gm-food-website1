'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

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
  status?: string | null;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const res = await fetch('/api/inquiries');
        if (res.ok) {
          const data = await res.json();
          setInquiries(data);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  // --- Dynamic Stats Calculations ---
  const totalInquiries = inquiries.length;

  const pendingCount = inquiries.filter(
    (item) => !item.status || item.status === 'NEW' || item.status === 'Pending'
  ).length;

  // Calculate Top Sourced Item dynamically
  const productCounts = inquiries.reduce((acc, item) => {
    const prod = item.productName || 'General Inquiry';
    acc[prod] = (acc[prod] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  let topProduct = 'N/A';
  let topProductPercentage = 0;

  if (totalInquiries > 0) {
    const sortedProducts = Object.entries(productCounts).sort((a, b) => b[1] - a[1]);
    if (sortedProducts.length > 0) {
      topProduct = sortedProducts[0][0];
      topProductPercentage = Math.round((sortedProducts[0][1] / totalInquiries) * 100);
    }
  }

  const stats = [
    {
      label: 'Total Inquiries',
      value: loading ? '...' : totalInquiries.toString(),
      change: 'Lifetime DB volume',
    },
    {
      label: 'Pending Quotes',
      value: loading ? '...' : pendingCount.toString(),
      change: pendingCount > 0 ? 'Requires attention' : 'All caught up!',
    },
    {
      label: 'Top Sourced Item',
      value: loading ? '...' : topProduct,
      change: loading ? '' : `${topProductPercentage}% of total requests`,
    },
  ];

  // Helper for "time ago" formatting
  const timeAgo = (dateString: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(dateString).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const recentQuotes = inquiries.slice(0, 5);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500 font-medium">
        Loading live dashboard analytics...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 text-sm">
            Welcome back! Here is a live summary of incoming B2B quote inquiries.
          </p>
        </div>
        <Link
          href="/admin/inquiries"
          className="text-xs font-semibold px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition"
        >
          Manage All Inquiries →
        </Link>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              {stat.label}
            </span>
            <div className="text-2xl font-extrabold text-slate-900 mb-2 truncate" title={stat.value}>
              {stat.value}
            </div>
            <span className="text-xs text-amber-600 font-medium">{stat.change}</span>
          </div>
        ))}
      </div>

      {/* RECENT REQUESTS TABLE */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Recent Spec Requests</h3>
          <span className="text-xs text-slate-400">Live synced from database</span>
        </div>

        {recentQuotes.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">
            No inquiry requests received yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  <th className="p-4 pl-6">Company / Buyer</th>
                  <th className="p-4">Product Specs</th>
                  <th className="p-4">Requested Volume</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentQuotes.map((req) => {
                  const currentStatus = req.status || 'Pending';
                  return (
                    <tr key={req.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-4 pl-6">
                        <div className="font-semibold text-slate-900">{req.company}</div>
                        <div className="text-xs text-slate-400">
                          {req.fullName} • {req.country} ({timeAgo(req.createdAt)})
                        </div>
                      </td>
                      <td className="p-4 text-slate-700 font-medium">
                        {req.productName || 'General Inquiry'}
                      </td>
                      <td className="p-4 text-slate-600">{req.quantity || 'N/A'}</td>
                      <td className="p-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                            currentStatus === 'NEW' || currentStatus === 'Pending'
                              ? 'bg-amber-100 text-amber-700'
                              : currentStatus === 'In Review'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {currentStatus}
                        </span>
                      </td>
                      <td className="p-4 pr-6">
                        <button
                          onClick={() => setSelectedInquiry(req)}
                          className="text-xs font-bold text-slate-800 hover:text-amber-600 underline"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* QUICK VIEW MODAL */}
      {selectedInquiry && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h2 className="text-lg font-bold text-slate-900">Inquiry Preview</h2>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1 text-xl"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Buyer</span>
                  <p className="font-semibold text-slate-800">{selectedInquiry.fullName}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Company</span>
                  <p className="font-semibold text-slate-800">{selectedInquiry.company}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Country</span>
                  <p className="font-semibold text-slate-800">{selectedInquiry.country}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Email</span>
                  <p className="font-semibold text-slate-800 truncate">{selectedInquiry.email}</p>
                </div>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">
                  Message / Requirements
                </span>
                <p className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-slate-700 whitespace-pre-wrap">
                  {selectedInquiry.message}
                </p>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${selectedInquiry.email}&su=${encodeURIComponent(
                  `Re: Quote for ${selectedInquiry.productName || 'Export Products'}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
              >
                Reply via Gmail
              </a>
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