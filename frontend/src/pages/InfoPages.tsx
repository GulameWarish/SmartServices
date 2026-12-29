import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, PhoneCall, Mail, MapPin, CheckCircle2 } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-royal">About GharSetu</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
        Trusted Services. Connected Homes.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        GharSetu is India&apos;s modern service booking marketplace built to bridge the gap between
        homeowners, commercial spaces, and background-verified local technicians. Every booking
        features upfront INR (₹) pricing, real-time slot availability, and server-verified Razorpay
        payments.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          { title: 'Verified Pros', desc: 'ID-verified and skill-assessed technicians across major Indian cities.' },
          { title: 'Transparent INR Pricing', desc: 'Clear upfront inspection and service charges with zero hidden fees.' },
          { title: '30-Day Service Warranty', desc: 'Every completed booking is backed by GharSetu quality assurance.' },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
            <ShieldCheck className="h-6 w-6 text-emeraldBrand" />
            <h2 className="mt-3 font-display text-base font-bold text-navy">{item.title}</h2>
            <p className="mt-1.5 text-sm text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal">Contact Us</span>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-navy">Get in touch with GharSetu</h1>
          <p className="mt-3 text-sm text-muted">
            Questions about a booking, partner onboarding, or commercial maintenance? Reach out to our
            India support desk.
          </p>
          <div className="mt-6 space-y-3 text-sm text-navy">
            <p className="flex items-center gap-2"><PhoneCall className="h-4 w-4 text-royal" /> +91 80 4568 9200</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-royal" /> support@gharsetu.in</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-royal" /> Indiranagar, Bengaluru 560038</p>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emeraldBrand" />
              <h2 className="mt-3 font-display text-lg font-bold text-navy">Message Received</h2>
              <p className="mt-1 text-sm text-muted">Our support team will respond within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <input required placeholder="Your Name" className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal" />
              <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal" />
              <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal" />
              <button type="submit" className="w-full rounded-xl bg-royal py-3 text-sm font-semibold text-white hover:bg-royal-hover">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function SupportPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-navy">Help &amp; Support</h1>
      <p className="mt-2 text-sm text-muted">Quick answers for bookings, rescheduling, and refunds.</p>
      <div className="mt-8 space-y-4">
        {[
          { q: 'How do I reschedule or cancel a booking?', a: 'Go to your Customer Dashboard, locate the upcoming booking, and click Cancel up to 4 hours before the scheduled slot.' },
          { q: 'How are refunds processed?', a: 'Prepaid Razorpay orders cancelled within policy are marked for refund automatically and settle within 5–7 business days.' },
          { q: 'How do I become a verified GharSetu provider?', a: 'Sign up as a Service Pro, add your services, and our admin team verifies your profile.' },
        ].map((item) => (
          <div key={item.q} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
            <h2 className="text-sm font-bold text-navy">{item.q}</h2>
            <p className="mt-1.5 text-sm text-muted">{item.a}</p>
          </div>
        ))}
      </div>
      <Link to="/contact" className="mt-6 inline-block text-sm font-semibold text-royal hover:underline">
        Still need help? Contact Support &rarr;
      </Link>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-navy">Privacy Policy</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        GharSetu collects only the information necessary to schedule home and commercial services,
        verify provider identities, and process payments securely via Razorpay. Passwords are
        hashed using bcrypt, and payment credentials are never stored on GharSetu servers.
      </p>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-navy">Terms &amp; Conditions</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        All service prices on GharSetu are listed in Indian Rupees (INR ₹). Cancellations made at
        least 4 hours prior to the booked time slot qualify for free cancellation. Spare parts or
        additional materials require explicit customer approval before billing.
      </p>
    </div>
  );
}
