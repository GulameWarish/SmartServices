import { Link } from 'react-router-dom';
import { Clock, MapPin, ShieldCheck, Star } from 'lucide-react';
import { Service } from '../../types';

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const imageUrl =
    service.images?.[0] ||
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card">
      <Link to={`/services/${service._id}`} className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy shadow-sm backdrop-blur">
          {service.category}
        </span>
        {service.provider?.isVerifiedProvider && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emeraldBrand/95 px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-royal" />
            {service.city}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {service.ratingAverage.toFixed(1)}
            <span className="font-normal text-muted">({service.ratingCount})</span>
          </span>
        </div>

        <Link to={`/services/${service._id}`} className="mt-2">
          <h3 className="line-clamp-1 font-display text-base font-bold text-navy transition-colors group-hover:text-royal">
            {service.title}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted">
          {service.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-line/80 pt-3.5">
          <div>
            <span className="text-xs text-muted">Starts at</span>
            <p className="font-display text-lg font-extrabold text-navy">
              ₹{service.price.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>{service.durationMinutes} min</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Link
            to={`/services/${service._id}`}
            className="rounded-xl border border-line py-2 text-center text-xs font-semibold text-navy transition hover:bg-slate-50"
          >
            View Details
          </Link>
          <Link
            to={`/book/${service._id}`}
            className="rounded-xl bg-royal py-2 text-center text-xs font-semibold text-white transition hover:bg-royal-hover"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
