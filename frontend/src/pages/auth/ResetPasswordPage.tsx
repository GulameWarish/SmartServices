import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../api/client';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const [token, setToken] = useState(params.get('token') || '');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatus('');
    try {
      const { data } = await api.post('/auth/reset-password', { token, password });
      setStatus(data.message);
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Reset failed.'
      );
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-navy">Reset Password</h1>
        {status && (
          <div className="mt-4 rounded-xl bg-emerald-50 p-3.5 text-sm text-emerald-700">
            {status}{' '}
            <Link to="/login" className="font-bold underline">
              Log in
            </Link>
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl bg-red-50 p-3.5 text-sm text-red-700">{error}</div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="text"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Reset token"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password (min 6 chars)"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-royal py-3 text-sm font-semibold text-white hover:bg-royal-hover"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
