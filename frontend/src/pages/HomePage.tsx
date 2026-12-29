import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Calendar,
  UserCheck,
  CheckCircle,
  ShieldCheck,
  IndianRupee,
  Clock,
  Award,
  ChevronDown,
  Star,
  ArrowRight,
} from 'lucide-react';
import { api } from '../api/client';
import { Service } from '../types';
import { HeroSection } from '../components/home/HeroSection';
import { ServiceCard } from '../components/ui/ServiceCard';

const FAQS = [
  {
    q: 'How are SmartService professionals verified?',
    a: 'Every service provider undergoes Aadhaar/PAN identity verification, background screening, and skill assessment before receiving the Verified badge.',
  },
  {
    q: 'Are there any hidden charges beyond the listed INR price?',
    a: 'No. Base inspection and labour charges are shown upfront in INR (₹). If spare parts are needed, the technician shares a quote for your approval first.',
  },
  {
    q: 'What is the cancellation and refund policy?',
    a: 'You can cancel or reschedule free of charge up to 4 hours before your booked time slot. Prepaid amounts are refunded automatically.',
  },
  {
    q: 'Is my online payment secure?',
    a: 'Yes. All payments use server-verified Razorpay orders with HMAC-SHA256 signature validation. We never store card or UPI credentials.',
  },
];

export function HomePage() {
  const [featured, setFeatured] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    api
      .get('/services?limit=6&sort=popular')
      .then((res) => setFeatured(res.data.services || []))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <HeroSection />

      {/* How It Works — 4-Step Flow matching reference image */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-royal">Simple Process</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-navy">
            How SmartService Works
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
            Book a verified professional in under 60 seconds with transparent pricing and live status updates.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: '1', title: 'Choose Service', desc: 'Pick from AC repair, plumbing, electrical, cleaning & more.', icon: Search },
            { step: '2', title: 'Select Date & Time', desc: 'Choose an instant slot that fits your schedule.', icon: Calendar },
            { step: '3', title: 'We Assign a Pro', desc: 'A background-verified specialist is confirmed for your slot.', icon: UserCheck },
            { step: '4', title: 'Service Done & Relax!', desc: 'Pay securely via Razorpay and rate your experience.', icon: CheckCircle },
          ].map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-line bg-white p-6 text-center shadow-soft"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-soft text-royal">
                <item.icon className="h-6 w-6" />
              </div>
              <span className="mt-4 inline-flex h-6 w-6 items-center justify-center rounded-full bg-royal text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-navy">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="border-y border-line/70 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-royal">Top Rated</span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-navy">
                Featured Home &amp; Commercial Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:underline"
            >
              Explore all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-80 animate-pulse rounded-2xl border border-line bg-slate-100" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-slate-50 p-10 text-center">
              <p className="font-semibold text-navy">No services listed yet.</p>
              <p className="mt-1 text-sm text-muted">
                Start the backend and run <code className="rounded bg-white px-2 py-0.5">npm run seed</code> or register as a provider to add services.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose SmartService + Verified Professionals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-emeraldBrand">
              Why SmartService
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy">
              Built for Trust, Speed &amp; Transparent INR Pricing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Whether it&apos;s an urgent AC breakdown in peak summer or commercial HVAC duct sanitization,
              SmartService pairs you with vetted experts at standardised prices.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Verified Professionals', desc: 'ID-checked & skill-certified technicians.', icon: ShieldCheck },
                { title: 'Upfront INR Pricing', desc: 'Clear rates before you confirm.', icon: IndianRupee },
                { title: 'On-Time Arrival', desc: 'Real-time slot tracking & updates.', icon: Clock },
                { title: '30-Day Warranty', desc: 'Backed by our service guarantee.', icon: Award },
              ].map((feat) => (
                <div key={feat.title} className="rounded-2xl border border-line bg-white p-4 shadow-soft">
                  <feat.icon className="h-5 w-5 text-royal" />
                  <h3 className="mt-2.5 text-sm font-bold text-navy">{feat.title}</h3>
                  <p className="mt-1 text-xs text-muted">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-card">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=80"
                alt="SmartService verified home cleaning and maintenance professional"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
              <div className="flex items-center justify-between px-3 py-4">
                <div>
                  <p className="font-display text-base font-bold text-navy">2,500+ Verified Pros Across India</p>
                  <p className="text-xs text-muted">Serving Bengaluru, Mumbai, Delhi NCR, Hyderabad &amp; Pune</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emeraldBrand">
                  4.8 ★ Avg Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line/70 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-navy">Loved by Homeowners</h2>
            <p className="mt-2 text-sm text-muted">Real feedback from verified SmartService bookings</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Priya Sharma',
                city: 'Bengaluru',
                quote: 'Booked a Split AC jet wash in 2 minutes. The technician arrived on time and the cooling difference was instant.',
              },
              {
                name: 'Rohan Kulkarni',
                city: 'Pune',
                quote: 'Upfront ₹399 electrical inspection without any surprise add-ons. Razorpay receipt came right to my dashboard.',
              },
              {
                name: 'Meera Nair',
                city: 'Mumbai',
                quote: 'Booked full home deep cleaning before Diwali. The 3-person crew was punctual, polite, and super thorough.',
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-line bg-bgPage p-6">
                <div className="flex gap-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-4 border-t border-line pt-3">
                  <p className="text-sm font-bold text-navy">{t.name}</p>
                  <p className="text-xs text-muted">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="text-center font-display text-3xl font-extrabold text-navy">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="rounded-2xl border border-line bg-white">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-navy"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <p className="border-t border-line/70 px-5 py-3.5 text-sm leading-relaxed text-muted">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy px-8 py-12 text-center text-white sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Ready to book your next service?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Discover verified technicians near you or join SmartService as a service partner.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/services"
              className="rounded-xl bg-royal px-6 py-3 text-sm font-semibold text-white transition hover:bg-royal-hover"
            >
              Explore Services
            </Link>
            <Link
              to="/register?role=provider"
              className="rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Become a Provider
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
