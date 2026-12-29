import { useEffect, useState } from 'react';
import { Plus, Trash2, Check, X, Briefcase, CalendarCheck, IndianRupee } from 'lucide-react';
import { api } from '../../api/client';
import { useAuthStore } from '../../store/authStore';
import { Booking, Service, SERVICE_CATEGORIES } from '../../types';

export function ProviderDashboard() {
  const { user } = useAuthStore();
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tab, setTab] = useState<'bookings' | 'services' | 'earnings'>('bookings');
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    category: SERVICE_CATEGORIES[0] as string,
    price: 499,
    durationMinutes: 60,
    city: 'Bengaluru',
  });

  const loadData = () => {
    api.get('/services/my').then((res) => setServices(res.data.services || [])).catch(() => {});
    api.get('/bookings/provider').then((res) => setBookings(res.data.bookings || [])).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/services', {
      ...form,
      price: Number(form.price),
      durationMinutes: Number(form.durationMinutes),
    });
    setShowForm(false);
    setForm({ ...form, title: '', description: '' });
    loadData();
  };

  const handleDeleteService = async (id: string) => {
    await api.delete(`/services/${id}`);
    loadData();
  };

  const handleBookingStatus = async (id: string, status: string) => {
    await api.patch(`/bookings/${id}/status`, { status });
    loadData();
  };

  const totalEarnings = bookings
    .filter((b) => b.paymentStatus === 'paid')
    .reduce((sum, b) => sum + b.priceSnapshot, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="rounded-2xl border border-line bg-white p-5 shadow-soft lg:col-span-3 lg:h-fit">
          <p className="text-xs font-bold uppercase tracking-wider text-royal">Provider Hub</p>
          <h2 className="mt-1 font-display text-lg font-extrabold text-navy">
            {user?.businessName || user?.name}
          </h2>
          <p className="text-xs text-muted">
            {user?.isVerifiedProvider ? '✓ Verified Partner' : 'Verification Pending'}
          </p>

          <nav className="mt-6 space-y-1.5">
            {[
              { id: 'bookings', label: 'Booking Requests', icon: CalendarCheck },
              { id: 'services', label: 'My Services', icon: Briefcase },
              { id: 'earnings', label: 'Earnings', icon: IndianRupee },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  tab === item.id ? 'bg-royal text-white' : 'text-muted hover:bg-slate-50 hover:text-navy'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          {tab === 'bookings' && (
            <div className="space-y-4">
              <h1 className="font-display text-2xl font-extrabold text-navy">Booking Requests</h1>
              {bookings.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center text-sm text-muted">
                  No booking requests yet.
                </div>
              ) : (
                bookings.map((b) => (
                  <div key={b._id} className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft sm:flex-row sm:items-center">
                    <div>
                      <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-xs font-bold capitalize text-royal">
                        {b.status}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-navy">
                        {b.service?.title}
                      </h3>
                      <p className="text-xs text-muted">
                        Customer: {b.customer?.name} &middot; {b.bookingDate} at {b.timeSlot}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {b.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleBookingStatus(b._id, 'confirmed')}
                            className="inline-flex items-center gap-1 rounded-xl bg-emeraldBrand px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <Check className="h-3.5 w-3.5" /> Accept
                          </button>
                          <button
                            onClick={() => handleBookingStatus(b._id, 'rejected')}
                            className="inline-flex items-center gap-1 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600"
                          >
                            <X className="h-3.5 w-3.5" /> Reject
                          </button>
                        </>
                      )}
                      {b.status === 'confirmed' && (
                        <button
                          onClick={() => handleBookingStatus(b._id, 'completed')}
                          className="rounded-xl bg-royal px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          Mark Completed
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'services' && (
            <div>
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-extrabold text-navy">My Services</h1>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-royal px-4 py-2 text-sm font-semibold text-white"
                >
                  <Plus className="h-4 w-4" /> Add Service
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleCreateService} className="mt-5 grid gap-4 rounded-2xl border border-line bg-white p-6 shadow-soft sm:grid-cols-2">
                  <input
                    required
                    placeholder="Service Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm sm:col-span-2"
                  />
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <input
                    required
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    min={99}
                    placeholder="Price (INR)"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    min={15}
                    placeholder="Duration (minutes)"
                    value={form.durationMinutes}
                    onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    required
                    placeholder="Detailed description..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-sm sm:col-span-2"
                  />
                  <button type="submit" className="rounded-xl bg-royal py-2.5 text-sm font-semibold text-white sm:col-span-2">
                    Publish Service
                  </button>
                </form>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {services.map((s) => (
                  <div key={s._id} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-semibold text-royal">{s.category}</span>
                        <h3 className="font-display text-base font-bold text-navy">{s.title}</h3>
                        <p className="mt-1 text-sm font-bold text-navy">₹{s.price.toLocaleString('en-IN')}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteService(s._id)}
                        aria-label="Delete service"
                        className="rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'earnings' && (
            <div className="rounded-2xl border border-line bg-white p-8 shadow-soft">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Total Confirmed Revenue</p>
              <p className="mt-2 font-display text-4xl font-extrabold text-navy">
                ₹{totalEarnings.toLocaleString('en-IN')}
              </p>
              <p className="mt-1 text-sm text-muted">Settled from verified customer payments.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
