import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.message);
      if (data.devResetToken) setDevToken(data.devResetToken);
    } catch {
      setMessage('Unable to process request right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-line bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-navy">Forgot Password</h1>
        <p className="mt-1 text-sm text-muted">
          Enter your registered email to receive a password reset token.
        </p>

        {message && (
          <div className="mt-4 rounded-xl bg-royal-soft p-3.5 text-sm text-navy">
            <p>{message}</p>
            {devToken && (
              <p className="mt-2 break-all text-xs text-royal">
                Dev Reset Token: <code>{devToken}</code> —{' '}
                <Link to={`/reset-password?token=${devToken}`} className="underline">
                  Reset now
                </Link>
              </p>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-royal py-3 text-sm font-semibold text-white hover:bg-royal-hover"
          >
            {loading ? 'Sending...' : 'Send Reset Instructions'}
          </button>
        </form>
      </div>
    </div>
  );
}
