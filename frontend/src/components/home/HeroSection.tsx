import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  CalendarCheck,
  ShieldCheck,
  CreditCard,
  Star,
  Sparkles,
  Wrench,
  Zap,
  Wind,
  Paintbrush,
  Hammer,
  CheckCircle2,
  Navigation,
  Lock,
} from 'lucide-react';

const MINI_CATEGORIES = [
  { name: 'Home Cleaning', short: 'Cleaning', price: '₹499', icon: Sparkles, color: 'bg-sky-50 text-sky-600' },
  { name: 'Plumbing', short: 'Plumbing', price: '₹349', icon: Wrench, color: 'bg-blue-50 text-royal' },
  { name: 'Electrical', short: 'Electrical', price: '₹399', icon: Zap, color: 'bg-amber-50 text-amber-600' },
  { name: 'AC Repair & HVAC', short: 'AC Repair', price: '₹599', icon: Wind, color: 'bg-cyan-50 text-cyan-600' },
  { name: 'Painting', short: 'Painting', price: '₹1,499', icon: Paintbrush, color: 'bg-indigo-50 text-indigo-600' },
  { name: 'Carpentry', short: 'Carpentry', price: '₹499', icon: Hammer, color: 'bg-emerald-50 text-emeraldBrand' },
];

export function HeroSection() {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (city.trim()) params.set('city', city.trim());
    navigate(`/services?${params.toString()}`);
  };

  return (
    <section className="hero-mesh relative overflow-hidden border-b border-line/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column — Matches reference image typography & 4 feature tiles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-royal shadow-soft">
              <ShieldCheck className="h-3.5 w-3.5 text-emeraldBrand" />
              <span>India&apos;s Verified Service Marketplace</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-5xl">
              Trusted Professionals.{' '}
              <span className="text-royal">Quality Services.</span> Right at Your Doorstep.
            </h1>

            <div className="mt-4 h-1 w-14 rounded-full bg-royal" />

            <p className="mt-4 text-base leading-relaxed text-muted">
              Book reliable home and commercial services with verified professionals. Simple booking,
              transparent INR pricing and dependable service.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-royal-hover"
              >
                Explore Services
              </Link>
              <Link
                to="/register?role=provider"
                className="rounded-xl border border-line bg-white px-6 py-3 text-sm font-semibold text-navy shadow-soft transition hover:border-royal/40 hover:bg-royal-soft/40"
              >
                Become a Provider
              </Link>
            </div>

            {/* 4 Mini Feature Cards matching reference */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Browse Services', icon: Search },
                { label: 'Book Instantly', icon: CalendarCheck },
                { label: 'Trusted Pros', icon: ShieldCheck },
                { label: 'Secure Payments', icon: CreditCard },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center rounded-2xl border border-line/80 bg-white p-3.5 text-center shadow-soft"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-soft text-royal">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="mt-2 text-xs font-semibold leading-tight text-navy">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Interactive Marketplace Showcase Card + Floating Trust Widgets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative lg:col-span-7"
          >
            <div className="rounded-3xl border border-line bg-white p-5 shadow-card sm:p-7">
              {/* Top hero preview banner */}
              <div className="grid items-center gap-5 rounded-2xl bg-gradient-to-br from-[#F4F8FF] to-white p-5 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <h2 className="font-display text-2xl font-extrabold leading-snug text-navy">
                    Professional care for your home,{' '}
                    <span className="text-royal">just a click away.</span>
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium text-muted">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emeraldBrand" /> Verified Pros
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emeraldBrand" /> Upfront ₹ Pricing
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emeraldBrand" /> Guaranteed
                    </span>
                  </div>
                </div>
                <div className="sm:col-span-5">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80"
                    alt="Verified SmartService technician servicing an air conditioner"
                    className="h-32 w-full rounded-xl object-cover shadow-sm sm:h-36"
                  />
                </div>
              </div>

              {/* Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-4 flex flex-col gap-2.5 rounded-2xl border border-line bg-slate-50/70 p-2 sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-2 rounded-xl bg-white px-3 py-2.5">
                  <Search className="h-4 w-4 text-muted" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="What service do you need? (e.g. AC, Plumbing)"
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                  />
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 sm:w-44">
                  <MapPin className="h-4 w-4 text-royal" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City (Bengaluru)"
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-royal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-royal-hover"
                >
                  Search
                </button>
              </form>

              {/* Popular Services Quick Grid */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-navy">Popular Services</h3>
                  <Link to="/services" className="text-xs font-semibold text-royal hover:underline">
                    View All
                  </Link>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {MINI_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.name}
                      to={`/services?category=${encodeURIComponent(cat.name)}`}
                      className="group flex flex-col items-center rounded-xl border border-line/80 bg-white p-2.5 text-center transition hover:border-royal/40 hover:shadow-soft"
                    >
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${cat.color}`}>
                        <cat.icon className="h-5 w-5" />
                      </div>
                      <span className="mt-2 text-xs font-semibold text-navy group-hover:text-royal">
                        {cat.short}
                      </span>
                      <span className="text-[11px] text-muted">From {cat.price}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Floating Trust Strip inside card footer */}
              <div className="mt-5 grid gap-2.5 border-t border-line/70 pt-4 sm:grid-cols-3">
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-royal">
                    <Navigation className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy">Live Tracking</p>
                    <p className="text-[11px] text-muted">Pro arrival updates</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emeraldBrand">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy">Secure Payment</p>
                    <p className="text-[11px] text-muted">Razorpay 256-bit SSL</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-navy">Rated 4.8 / 5</p>
                    <p className="text-[11px] text-muted">2,500+ verified reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
