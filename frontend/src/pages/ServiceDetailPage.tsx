import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  Calendar,
  ArrowLeft,
} from 'lucide-react';
import { api } from '../api/client';
import { Review, Service } from '../types';

export function ServiceDetailPage() {
  const { id } = useParams();
  const [service, setService] = useState<Service | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/services/${id}`)
      .then((res) => {
        setService(res.data.service);
        setReviews(res.data.reviews || []);
      })
      .catch(() => setService(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-navy">Service not found</h1>
        <Link to="/services" className="mt-4 inline-block text-sm font-semibold text-royal">
          Back to services
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Services
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Image, description, inclusions, reviews */}
        <div className="space-y-8 lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
            <img
              src={service.images?.[0]}
              alt={service.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-royal-soft px-3 py-1 text-xs font-bold text-royal">
                {service.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                <MapPin className="h-3.5 w-3.5 text-royal" /> {service.city}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {service.ratingAverage.toFixed(1)} ({service.ratingCount} reviews)
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {service.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>

            <div className="mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-navy">What&apos;s Included</h3>
                <ul className="mt-3 space-y-2">
                  {(service.whatsIncluded?.length
                    ? service.whatsIncluded
                    : ['Complete service inspection', 'Standard tools & equipment', 'Post-service cleanup']
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">What&apos;s Excluded</h3>
                <ul className="mt-3 space-y-2">
                  {(service.whatsExcluded?.length
                    ? service.whatsExcluded
                    : ['Replacement spare parts (billed separately with approval)']
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-muted">
              <strong className="text-navy">Cancellation Policy:</strong> {service.cancellationPolicy}
            </div>
          </div>

          {/* Reviews */}
          <div className="rounded-2xl border border-line bg-white p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold text-navy">
              Customer Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No written reviews yet for this service.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="border-b border-line pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-navy">{rev.customer?.name}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {rev.rating}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Sticky Booking & Provider Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-5">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <p className="text-xs font-medium text-muted">Transparent Pricing</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold text-navy">
                  ₹{service.price.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-muted">inclusive of inspection</span>
              </div>

              <div className="mt-4 space-y-2.5 border-y border-line py-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted">
                    <Clock className="h-4 w-4 text-royal" /> Estimated Duration
                  </span>
                  <span className="font-semibold text-navy">{service.durationMinutes} mins</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-muted">
                    <Calendar className="h-4 w-4 text-royal" /> Instant Slots
                  </span>
                  <span className="font-semibold text-emeraldBrand">Available Today</span>
                </div>
              </div>

              <Link
                to={`/book/${service._id}`}
                className="mt-5 block w-full rounded-xl bg-royal py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-royal-hover"
              >
                Book Now
              </Link>
            </div>

            <div className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-royal-soft font-display text-base font-bold text-royal">
                  {service.provider?.name?.charAt(0) || 'P'}
                </div>
                <div>
                  <p className="text-sm font-bold text-navy">
                    {service.provider?.businessName || service.provider?.name}
                  </p>
                  {service.provider?.isVerifiedProvider && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emeraldBrand">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified Partner
                    </span>
                  )}
                </div>
              </div>
              {service.provider?.bio && (
                <p className="mt-3 text-xs leading-relaxed text-muted">{service.provider.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
