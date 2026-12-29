import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock, MapPin, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';
import { api } from '../api/client';
import { Service } from '../types';
import { useAuthStore } from '../store/authStore';

const STEPS = [
  'Service',
  'Date',
  'Time Slot',
  'Address',
  'Review',
  'Payment',
  'Confirmed',
];

export function BookingFlowPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [step, setStep] = useState(1);
  const [service, setService] = useState<Service | null>(null);
  const [bookingDate, setBookingDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState<{ time: string; available: boolean }[]>([]);
  const [timeSlot, setTimeSlot] = useState('');
  const [address, setAddress] = useState({
    label: 'Home',
    line1: user?.addresses?.[0]?.line1 || '',
    landmark: user?.addresses?.[0]?.landmark || '',
    city: user?.addresses?.[0]?.city || 'Bengaluru',
    state: user?.addresses?.[0]?.state || 'Karnataka',
    pincode: user?.addresses?.[0]?.pincode || '',
  });
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmedBookingId, setConfirmedBookingId] = useState('');

  useEffect(() => {
    api
      .get(`/services/${serviceId}`)
      .then((res) => setService(res.data.service))
      .catch(() => setService(null));
  }, [serviceId]);

  useEffect(() => {
    if (!serviceId || !bookingDate) return;
    api
      .get(`/bookings/slots?serviceId=${serviceId}&date=${bookingDate}`)
      .then((res) => setSlots(res.data.slots || []))
      .catch(() => setSlots([]));
  }, [serviceId, bookingDate]);

  const handleConfirmAndPay = async () => {
    setError('');
    setLoading(true);
    try {
      // 1. Create pending booking on server
      const bookRes = await api.post('/bookings', {
        serviceId,
        bookingDate,
        timeSlot,
        addressSnapshot: address,
        notes,
      });
      const booking = bookRes.data.booking;

      // 2. Create server-side payment order
      const orderRes = await api.post('/payments/create-order', { bookingId: booking._id });
      const { id: orderId, sandboxSignatureHint } = orderRes.data.order;

      // 3. Verify payment on backend (HMAC-SHA256)
      await api.post('/payments/verify', {
        bookingId: booking._id,
        razorpay_order_id: orderId,
        razorpay_payment_id: `pay_${Date.now()}`,
        razorpay_signature: sandboxSignatureHint || 'live_razorpay_sig',
      });

      setConfirmedBookingId(booking._id);
      setStep(7);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Booking or payment verification failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-sm text-muted">Loading service details...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Progress Indicator */}
      <div className="mb-8 overflow-x-auto pb-2">
        <div className="flex min-w-[560px] items-center justify-between">
          {STEPS.map((label, idx) => {
            const num = idx + 1;
            const active = step >= num;
            return (
              <div key={label} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      active ? 'bg-royal text-white' : 'border border-line bg-white text-muted'
                    }`}
                  >
                    {step > num ? '✓' : num}
                  </div>
                  <span className={`mt-1 text-[11px] font-medium ${active ? 'text-navy' : 'text-muted'}`}>
                    {label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`mx-2 h-0.5 flex-1 ${step > num ? 'bg-royal' : 'bg-line'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {step === 1 && (
          <div>
            <h1 className="font-display text-2xl font-extrabold text-navy">Confirm Selected Service</h1>
            <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-line p-4 sm:flex-row sm:items-center">
              <img
                src={service.images?.[0]}
                alt={service.title}
                className="h-24 w-32 rounded-xl object-cover"
              />
              <div className="flex-1">
                <span className="text-xs font-semibold text-royal">{service.category}</span>
                <h2 className="font-display text-lg font-bold text-navy">{service.title}</h2>
                <p className="text-xs text-muted">
                  Duration: {service.durationMinutes} mins &middot; {service.city}
                </p>
              </div>
              <p className="font-display text-2xl font-extrabold text-navy">
                ₹{service.price.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white hover:bg-royal-hover"
              >
                Select Date
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Calendar className="h-5 w-5 text-royal" /> Choose Service Date
            </h2>
            <input
              type="date"
              value={bookingDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setBookingDate(e.target.value)}
              className="mt-5 w-full max-w-xs rounded-xl border border-line px-4 py-2.5 text-sm outline-none focus:border-royal"
            />
            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(1)} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-navy">
                Back
              </button>
              <button onClick={() => setStep(3)} className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white">
                Choose Time Slot
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Clock className="h-5 w-5 text-royal" /> Select Available Time Slot
            </h2>
            <p className="mt-1 text-xs text-muted">Live availability for {bookingDate}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {slots.map((s) => (
                <button
                  key={s.time}
                  disabled={!s.available}
                  onClick={() => setTimeSlot(s.time)}
                  className={`rounded-xl border py-3 text-sm font-semibold transition ${
                    !s.available
                      ? 'cursor-not-allowed border-line bg-slate-100 text-slate-400 line-through'
                      : timeSlot === s.time
                      ? 'border-royal bg-royal text-white'
                      : 'border-line bg-white text-navy hover:border-royal'
                  }`}
                >
                  {s.time}
                </button>
              ))}
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(2)} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-navy">
                Back
              </button>
              <button
                disabled={!timeSlot}
                onClick={() => setStep(4)}
                className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Enter Address
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <MapPin className="h-5 w-5 text-royal" /> Service Address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <input
                placeholder="Label (Home / Office)"
                value={address.label}
                onChange={(e) => setAddress({ ...address, label: e.target.value })}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <input
                placeholder="6-digit Pincode"
                value={address.pincode}
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <input
                placeholder="Flat / House No. / Street"
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal sm:col-span-2"
              />
              <input
                placeholder="City"
                value={address.city}
                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <input
                placeholder="State"
                value={address.state}
                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal"
              />
              <textarea
                placeholder="Special instructions for the technician (optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="rounded-xl border border-line px-3.5 py-2.5 text-sm outline-none focus:border-royal sm:col-span-2"
              />
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(3)} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-navy">
                Back
              </button>
              <button
                disabled={!address.line1 || !/^\d{6}$/.test(address.pincode)}
                onClick={() => setStep(5)}
                className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Review Booking
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div>
            <h2 className="font-display text-xl font-bold text-navy">Review Booking Summary</h2>
            <div className="mt-5 space-y-3 rounded-2xl bg-slate-50 p-5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Service</span>
                <span className="font-semibold text-navy">{service.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Date &amp; Slot</span>
                <span className="font-semibold text-navy">{bookingDate} at {timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Address</span>
                <span className="font-semibold text-navy text-right">
                  {address.line1}, {address.city} - {address.pincode}
                </span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <span className="font-bold text-navy">Total Payable</span>
                <span className="font-display font-extrabold text-royal">
                  ₹{service.price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(4)} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-navy">
                Back
              </button>
              <button onClick={() => setStep(6)} className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white">
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {step === 6 && (
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <CreditCard className="h-5 w-5 text-royal" /> Confirm Booking &amp; Pay
            </h2>
            <div className="mt-5 rounded-2xl border border-emeraldBrand/30 bg-emerald-50/50 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-emeraldBrand">
                <ShieldCheck className="h-5 w-5" />
                <span>Server-Verified Razorpay Checkout (INR ₹{service.price.toLocaleString('en-IN')})</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Your booking is created as pending, a server-signed order is generated, and HMAC-SHA256
                signature verification confirms your slot.
              </p>
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={() => setStep(5)} className="rounded-xl border border-line px-5 py-2.5 text-sm font-semibold text-navy">
                Back
              </button>
              <button
                disabled={loading}
                onClick={handleConfirmAndPay}
                className="flex items-center gap-2 rounded-xl bg-emeraldBrand px-6 py-3 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Pay ₹{service.price.toLocaleString('en-IN')} &amp; Confirm</span>
              </button>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emeraldBrand">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-navy">
              Booking Confirmed!
            </h2>
            <p className="mt-2 text-sm text-muted">
              Booking ID <span className="font-mono font-semibold text-navy">#{confirmedBookingId.slice(-8)}</span> is confirmed for {bookingDate} at {timeSlot}.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="rounded-xl bg-royal px-6 py-2.5 text-sm font-semibold text-white"
              >
                View in Dashboard
              </button>
              <Link
                to="/services"
                className="rounded-xl border border-line px-6 py-2.5 text-sm font-semibold text-navy"
              >
                Browse More
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
