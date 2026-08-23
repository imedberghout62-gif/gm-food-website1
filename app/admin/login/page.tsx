'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple password check for quick deployment (replace with your desired password)
    if (password === 'gmfood2026') {
      localStorage.setItem('gm_admin_authenticated', 'true');
      router.push('/admin');
    } else {
      setError('Invalid password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl border border-slate-800">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-amber-600 font-bold block mb-2">
            EURL GM FOOD EXPORT
          </span>
          <h1 className="text-2xl font-bold text-slate-900">Admin Portal Access</h1>
          <p className="text-xs text-slate-400 mt-1">Enter management credentials to proceed</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Access Code / Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="••••••••••••"
              className="w-full px-4 py-3 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs font-semibold text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-xl text-sm transition-colors shadow-md"
          >
            Authenticate & Log In
          </button>
        </form>

        <div className="mt-8 pt-4 border-t border-slate-100 text-center">
          <a href="/" className="text-xs text-slate-400 hover:text-amber-600 transition-colors">
            ← Back to Public Website
          </a>
        </div>
      </div>
    </div>
  );
}