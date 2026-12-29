import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid 10-digit mobile number').max(15),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['customer', 'provider']),
  businessName: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

function getPasswordStrength(pw: string) {
  if (!pw) return { label: '', color: 'bg-slate-200', width: 'w-0' };
  let score = 0;
  if (pw.length >= 6) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw) && pw.length >= 8) score++;
  if (score <= 1) return { label: 'Weak', color: 'bg-red-500', width: 'w-1/3' };
  if (score === 2) return { label: 'Medium', color: 'bg-amber-500', width: 'w-2/3' };
  return { label: 'Strong', color: 'bg-emeraldBrand', width: 'w-full' };
}

export function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'provider' ? 'provider' : 'customer';
  const { register: registerUser, loading } = useAuthStore();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { role: initialRole },
  });

  const role = watch('role');
  const password = watch('password') || '';
  const strength = getPasswordStrength(password);

  const onSubmit = async (values: FormValues) => {
    setError('');
    try {
      const user = await registerUser(values);
      navigate(user.role === 'provider' ? '/provider' : '/dashboard');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Registration failed. Please try again.';
      setError(msg);
    }
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-2">
      <div className="hidden overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-card lg:block">
        <img
          src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1000&q=80"
          alt="Professional residential plumbing technician"
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
        <div className="p-5">
          <h2 className="font-display text-2xl font-bold text-navy">
            Join SmartService India
          </h2>
          <p className="mt-1 text-sm text-muted">
            Book verified home experts in seconds or grow your service business with instant leads.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-card">
        <h1 className="font-display text-2xl font-extrabold text-navy">Create your account</h1>
        <p className="mt-1 text-sm text-muted">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-royal hover:underline">
            Sign in
          </Link>
        </p>

        {/* Role Selector */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          {(['customer', 'provider'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setValue('role', r)}
              className={`rounded-lg py-2 text-xs font-bold capitalize transition ${
                role === r ? 'bg-white text-navy shadow-sm' : 'text-muted hover:text-navy'
              }`}
            >
              {r === 'customer' ? 'I need a Service' : 'I am a Service Pro'}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-navy">Full Name</label>
            <input
              {...register('name')}
              placeholder="Priya Sharma"
              className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>

          {role === 'provider' && (
            <div>
              <label className="block text-xs font-semibold text-navy">Business / Shop Name</label>
              <input
                {...register('businessName')}
                placeholder="CoolAir Pro HVAC Services"
                className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-navy">Email Address</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy">Mobile Number (India)</label>
            <input
              {...register('phone')}
              placeholder="9876543210"
              className="mt-1 w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy">Password</label>
            <div className="relative mt-1">
              <input
                type={showPass ? 'text' : 'password'}
                {...register('password')}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-line px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-royal"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-2.5 text-muted hover:text-navy"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {password && (
              <div className="mt-2">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full transition-all ${strength.color} ${strength.width}`} />
                </div>
                <p className="mt-1 text-[11px] text-muted">Strength: {strength.label}</p>
              </div>
            )}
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
            <span>Create Account</span>
          </button>
        </form>
      </div>
    </div>
  );
}
