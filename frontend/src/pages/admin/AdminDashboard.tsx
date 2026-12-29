import { useEffect, useState } from 'react';
import { Users, Briefcase, Calendar, IndianRupee, ShieldCheck } from 'lucide-react';
import { api } from '../../api/client';
import { Booking, User } from '../../types';

interface AdminStats {
  totalCustomers: number;
  totalProviders: number;
  verifiedProviders: number;
  totalServices: number;
  totalBookings: number;
  totalRevenueInr: number;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const loadAdmin = () => {
    api.get('/admin/stats').then((res) => setStats(res.data.stats)).catch(() => {});
    api.get('/admin/users').then((res) => setUsers(res.data.users || [])).catch(() => {});
    api.get('/admin/bookings').then((res) => setBookings(res.data.bookings || [])).catch(() => {});
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const handleVerifyProvider = async (id: string) => {
    await api.patch(`/admin/providers/${id}/verify`);
    loadAdmin();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-extrabold text-navy">Admin Control Center</h1>
      <p className="mt-1 text-sm text-muted">Platform KPIs, provider verification, and booking oversight</p>

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Customers', value: stats?.totalCustomers ?? 0, icon: Users },
          { label: 'Total Providers', value: stats?.totalProviders ?? 0, icon: Briefcase },
          { label: 'Total Bookings', value: stats?.totalBookings ?? 0, icon: Calendar },
          { label: 'Platform Revenue', value: `₹${(stats?.totalRevenueInr ?? 0).toLocaleString('en-IN')}`, icon: IndianRupee },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
            <kpi.icon className="h-5 w-5 text-royal" />
            <p className="mt-3 text-xs font-medium text-muted">{kpi.label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-navy">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Providers Verification Table */}
      <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft">
        <h2 className="font-display text-lg font-bold text-navy">Users &amp; Provider Verification</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th className="pb-3 font-semibold">Name</th>
                <th className="pb-3 font-semibold">Email</th>
                <th className="pb-3 font-semibold">Role</th>
                <th className="pb-3 font-semibold">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {users.map((u) => {
                const uid = u._id || u.id;
                return (
                  <tr key={uid}>
                    <td className="py-3 font-semibold text-navy">{u.name}</td>
                    <td className="py-3 text-muted">{u.email}</td>
                    <td className="py-3 capitalize text-navy">{u.role}</td>
                    <td className="py-3">
                      {u.role === 'provider' ? (
                        <button
                          onClick={() => handleVerifyProvider(uid)}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold ${
                            u.isVerifiedProvider
                              ? 'bg-emerald-50 text-emeraldBrand'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {u.isVerifiedProvider ? 'Verified' : 'Verify Now'}
                        </button>
                      ) : (
                        <span className="text-xs text-muted">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-soft">
        <h2 className="font-display text-lg font-bold text-navy">Recent Platform Bookings</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs text-muted">
                <th className="pb-3 font-semibold">Service</th>
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">Date &amp; Slot</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td className="py-3 font-semibold text-navy">{b.service?.title}</td>
                  <td className="py-3 text-muted">{b.customer?.name}</td>
                  <td className="py-3 text-muted">{b.bookingDate} {b.timeSlot}</td>
                  <td className="py-3 font-semibold text-navy">₹{b.priceSnapshot.toLocaleString('en-IN')}</td>
                  <td className="py-3 capitalize text-royal">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
