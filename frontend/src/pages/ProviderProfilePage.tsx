import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Star, ArrowLeft } from 'lucide-react';
import { api } from '../api/client';
import { Review, Service, User } from '../types';
import { ServiceCard } from '../components/ui/ServiceCard';

export function ProviderProfilePage() {
  const { id } = useParams();
  const [provider, setProvider] = useState<User | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/services/providers/${id}`)
      .then((res) => {
        setProvider(res.data.provider);
        setServices(res.data.services || []);
        setReviews(res.data.reviews || []);
      })
      .catch(() => setProvider(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-64 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-navy">Provider not found</h1>
        <Link to="/services" className="mt-4 inline-block text-sm font-semibold text-royal">
          Browse Services
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> Back to Services
      </Link>

      <div className="mt-6 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-royal-soft font-display text-3xl font-extrabold text-royal">
            {provider.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-extrabold text-navy">
                {provider.businessName || provider.name}
              </h1>
              {provider.isVerifiedProvider && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emeraldBrand">
                  <ShieldCheck className="h-3.5 w-3.5" /> GharSetu Verified
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">Specialist: {provider.name}</p>
            {provider.bio && <p className="mt-2 text-sm text-ink">{provider.bio}</p>}
            {provider.serviceAreas && provider.serviceAreas.length > 0 && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 text-royal" />
                Serving: {provider.serviceAreas.join(', ')}
              </p>
            )}
          </div>
        </div>
      </div>

      <h2 className="mt-10 font-display text-xl font-bold text-navy">
        Services Offered ({services.length})
      </h2>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <ServiceCard key={s._id} service={s} />
        ))}
      </div>

      <h2 className="mt-12 font-display text-xl font-bold text-navy">
        Customer Reviews ({reviews.length})
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {reviews.length === 0 ? (
          <p className="text-sm text-muted">No reviews yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-navy">{r.customer?.name}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {r.rating}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
