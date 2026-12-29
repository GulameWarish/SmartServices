import { Link } from 'react-router-dom';
import { Home, ShieldCheck, PhoneCall, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal text-white">
                <Home className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-extrabold text-white">
                SmartService
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              India&apos;s trusted marketplace for verified home &amp; commercial maintenance
              professionals. Transparent INR pricing and guaranteed service quality.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Verified Professionals</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Popular Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link to="/services?category=AC+Repair+%26+HVAC" className="hover:text-white">AC Repair &amp; HVAC</Link></li>
              <li><Link to="/services?category=Plumbing" className="hover:text-white">Plumbing Services</Link></li>
              <li><Link to="/services?category=Electrical" className="hover:text-white">Electrical Wiring</Link></li>
              <li><Link to="/services?category=Home+Cleaning" className="hover:text-white">Home Deep Cleaning</Link></li>
              <li><Link to="/services?category=Appliance+Repair" className="hover:text-white">Appliance Repair</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link to="/services" className="hover:text-white">Browse All Services</Link></li>
              <li><Link to="/register?role=provider" className="hover:text-white">Become a Service Pro</Link></li>
              <li><Link to="/login" className="hover:text-white">Customer Login</Link></li>
              <li><a href="/#faq" className="hover:text-white">FAQs &amp; Cancellation Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Support (India)</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-royal" />
                <span>+91 80 4568 9200</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-royal" />
                <span>support@smartservice.in</span>
              </li>
              <li className="text-xs text-slate-400">
                Serving Bengaluru, Mumbai, Delhi NCR, Hyderabad &amp; Pune.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SmartService Marketplace India. All rights reserved.</p>
          <p>Currency: INR (₹) &middot; Payments secured by Razorpay</p>
        </div>
      </div>
    </footer>
  );
}
