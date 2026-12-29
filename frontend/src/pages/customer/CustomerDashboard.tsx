import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Bell, CreditCard, Star, MapPin } from 'lucide-react';
import { api } from '../../api/client';
import { useAuthStore } from '../../store/authStore';
import { Booking, NotificationItem } from '../../types';

export function CustomerDashboard() {
  const { user } = useAuthStore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [tab, setTab] = useState<'upcoming' | 'history' | 'notifications'>('upcoming');
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const loadData = () => {
    api.get('/bookings/my').then((res) => setBookings(res.data.bookings || [])).catch(() => {});
    api.get('/notifications').then((res) => setNotifications(res.data.notifications || [])).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCancel = async (id: string) => {
    await api.patch(`/bookings/${id}/status`, { status: 'cancelled' });
    loadData();
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewBookingId) return;
    await api.post('/reviews', { bookingId: reviewBookingId, rating, comment });
    setReviewBookingId(null);
    setComment('');
    loadData();
  };

  const upcoming = bookings.filter((b) => ['pending', 'confirmed', 'in_progress'].includes(b.status));
  const history = bookings.filter((b) => ['completed', 'cancelled', 'rejected'].includes(b.status));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-300">
            Customer Dashboard
          </span>
          <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-300">{user?.email}</p>
        </div>
        <Link
          to="/services"
          className="rounded-xl bg-royal px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-royal-hover"
        >
          + Book New Service
        </Link>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2 border-b border-line pb-3">
        {[
          { key: 'upcoming', label: `Upcoming (${upcoming.length})`, icon: Calendar },
          { key: 'history', label: `Past & Cancelled (${history.length})`, icon: CreditCard },
          { key: 'notifications', label: `Notifications (${notifications.length})`, icon: Bell },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === t.key ? 'bg-royal text-white' : 'bg-white text-muted hover:text-navy'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {tab === 'upcoming' &&
          (upcoming.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center">
              <p className="font-semibold text-navy">No upcoming bookings</p>
              <Link to="/services" className="mt-2 inline-block text-sm font-semibold text-royal">
                Explore services
              </Link>
            </div>
          ) : (
            upcoming.map((b) => (
              <div key={b._id} className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-xs font-bold capitalize text-royal">
                      {b.status}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-emeraldBrand">
                      Payment: {b.paymentStatus}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{b.service?.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                    <Calendar className="h-3.5 w-3.5" /> {b.bookingDate} at {b.timeSlot} &middot;{' '}
                    <MapPin className="h-3.5 w-3.5" /> {b.addressSnapshot?.city}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-display text-xl font-extrabold text-navy">
                    ₹{b.priceSnapshot.toLocaleString('en-IN')}
                  </p>
                  <button
                    onClick={() => handleCancel(b._id)}
                    className="rounded-xl border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))
          ))}

        {tab === 'history' &&
          history.map((b) => (
            <div key={b._id} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold capitalize text-navy">
                    {b.status}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{b.service?.title}</h3>
                  <p className="text-xs text-muted">
                    {b.bookingDate} at {b.timeSlot} &middot; ₹{b.priceSnapshot.toLocaleString('en-IN')}
                  </p>
                </div>
                {b.status === 'completed' && (
                  <button
                    onClick={() => setReviewBookingId(b._id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700 hover:bg-amber-100"
                  >
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> Leave Review
                  </button>
                )}
              </div>

              {reviewBookingId === b._id && (
                <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3 border-t border-line pt-4">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-navy">Rating:</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="rounded-lg border border-line px-2 py-1 text-xs"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} Stars</option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience with the technician..."
                    className="w-full rounded-xl border border-line p-3 text-sm outline-none"
                  />
                  <button type="submit" className="rounded-xl bg-royal px-4 py-2 text-xs font-semibold text-white">
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          ))}

        {tab === 'notifications' &&
          notifications.map((n) => (
            <div key={n._id} className="rounded-2xl border border-line bg-white p-4 shadow-soft">
              <p className="text-sm font-bold text-navy">{n.title}</p>
              <p className="mt-0.5 text-xs text-muted">{n.message}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
