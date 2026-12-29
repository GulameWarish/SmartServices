import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const { login, loading } = useAuthStore();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setError('');
    try {
      const user = await login(values.email, values.password);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'provider') navigate('/provider');
      else navigate('/dashboard');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Login failed. Please check your credentials.';
      setError(msg);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-2">
      <div className="hidden overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-card lg:block">
        <img
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1000&q=80"
          alt="Certified electrician working safely in a residential home"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div className="p-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emeraldBrand">
            <ShieldCheck className="h-4 w-4" /> Trusted by 25,000+ households across India
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-navy">
            Welcome back to SmartService
          </h2>
          <p className="mt-1 text-sm text-muted">
            Track upcoming bookings, manage saved addresses, and download Razorpay receipts.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-navy">Sign in to your account</h1>
        <p className="mt-1 text-sm text-muted">
          New here?{' '}
          <Link to="/register" className="font-semibold text-royal hover:underline">
            Create an account
          </Link>
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-navy">Email Address</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-navy">Password</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-royal hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative mt-1.5">
              <input
                type={showPass ? 'text' : 'password'}
                {...register('password')}
                placeholder="••••••••"
                className="w-full rounded-xl border border-line px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-royal"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-2.5 text-muted hover:text-navy"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal py-3 text-sm font-semibold text-white transition hover:bg-royal-hover disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Sign In</span>
          </button>
        </form>
      </div>
    </div>
  );
}
