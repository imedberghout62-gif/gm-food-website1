'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Skip auth check if on the login page
    if (pathname === '/admin/login') {
      setLoading(false);
      return;
    }

    const auth = localStorage.getItem('gm_admin_authenticated');
    if (auth !== 'true') {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, [pathname, router]);

  // If on login page, render children directly without the sidebar layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-amber-500 font-semibold text-sm">
        Authenticating session...
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('gm_admin_authenticated');
    router.push('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-slate-800">
            <span className="text-xs uppercase tracking-widest text-amber-500 font-bold block mb-1">
              Management Portal
            </span>
            <h1 className="text-xl font-bold text-white">GM FOOD Admin</h1>
          </div>

          <nav className="p-4 space-y-1">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors text-slate-200"
            >
              📊 Overview
            </Link>
            <Link
              href="/admin/quotes"
              className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors text-slate-200"
            >
              📑 Quote Requests
            </Link>
            <Link
              href="/admin/products"
              className="flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors text-slate-200"
            >
              📦 Products Catalog
            </Link>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between text-xs text-slate-400 hover:text-white transition-colors py-1.5 px-2"
          >
            <span>View Public Site</span>
            <span>↗</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full text-left text-xs text-red-400 hover:text-red-300 font-medium py-1.5 px-2 transition-colors"
          >
            🚪 Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-600">Export Control Panel</h2>
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-medium text-slate-500">Admin Session Active</span>
          </div>
        </header>

        <main className="p-8 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}