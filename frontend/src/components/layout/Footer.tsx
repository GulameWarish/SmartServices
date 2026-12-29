import { Link } from 'react-router-dom';
import { ShieldCheck, PhoneCall, Mail } from 'lucide-react';
import { GharSetuLogo } from '../ui/GharSetuLogo';

export function Footer() {
  return (
    <footer className="border-t border-line bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-block">
              <GharSetuLogo inverted />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Trusted Services. Connected Homes. India&apos;s marketplace for verified home &amp;
              commercial maintenance professionals with transparent INR pricing.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              <span>100% Verified Professionals</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Popular Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link to="/services?category=AC+Repair+%26+Service" className="hover:text-white">AC Repair &amp; Service</Link></li>
              <li><Link to="/services?category=Plumbing" className="hover:text-white">Plumbing Services</Link></li>
              <li><Link to="/services?category=Electrician" className="hover:text-white">Electrician</Link></li>
              <li><Link to="/services?category=Deep+Cleaning" className="hover:text-white">Deep Cleaning</Link></li>
              <li><Link to="/services?category=Pest+Control" className="hover:text-white">Pest Control</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company &amp; Legal</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-white">About GharSetu</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link to="/support" className="hover:text-white">Help &amp; Support</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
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
                <span>support@gharsetu.in</span>
              </li>
              <li className="text-xs text-slate-400">
                Serving Bengaluru, Mumbai, Delhi NCR, Hyderabad &amp; Pune.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} GharSetu India. All rights reserved.</p>
          <p>Currency: INR (₹) &middot; Payments secured by Razorpay</p>
        </div>
      </div>
    </footer>
  );
}
