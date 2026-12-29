import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { api } from '../api/client';
import { Service, SERVICE_CATEGORIES } from '../types';
import { ServiceCard } from '../components/ui/ServiceCard';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');

  const fetchServices = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set('q', q.trim());
      if (category !== 'all') params.set('category', category);
      if (city.trim()) params.set('city', city.trim());
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (minRating) params.set('minRating', minRating);
      if (sort) params.set('sort', sort);

      const { data } = await api.get(`/services?${params.toString()}`);
      setServices(data.services || []);
      setTotal(data.pagination?.total || 0);
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [category, sort, minRating]);

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    if (category !== 'all') next.set('category', category);
    if (city) next.set('city', city);
    setSearchParams(next);
    fetchServices();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-navy">Explore Services</h1>
          <p className="mt-1 text-sm text-muted">
            {total} verified {total === 1 ? 'service' : 'services'} available with upfront INR pricing
          </p>
        </div>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-medium text-navy outline-none focus:border-royal"
          >
            <option value="popular">Most Popular</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={handleFilterSubmit}
        className="mt-6 grid gap-3 rounded-2xl border border-line bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-6"
      >
        <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 lg:col-span-2">
          <Search className="h-4 w-4 text-muted" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search AC, plumbing, deep clean..."
            className="w-full text-sm outline-none"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy outline-none"
        >
          <option value="all">All Categories</option>
          {SERVICE_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 rounded-xl border border-line px-3 py-2">
          <MapPin className="h-4 w-4 text-royal" />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (e.g. Bengaluru)"
            className="w-full text-sm outline-none"
          />
        </div>

        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-navy outline-none"
        >
          <option value="">Any Budget</option>
          <option value="500">Under ₹500</option>
          <option value="1000">Under ₹1,000</option>
          <option value="2500">Under ₹2,500</option>
        </select>

        <button
          type="submit"
          className="rounded-xl bg-royal px-4 py-2 text-sm font-semibold text-white transition hover:bg-royal-hover"
        >
          Apply Filters
        </button>
      </form>

      {/* Results Grid */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl border border-line bg-slate-100" />
          ))}
        </div>
      ) : services.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-white p-12 text-center">
          <p className="font-display text-lg font-bold text-navy">No matching services found</p>
          <p className="mt-1 text-sm text-muted">Try clearing your city or budget filters.</p>
          <button
            onClick={() => {
              setQ('');
              setCategory('all');
              setCity('');
              setMaxPrice('');
              setMinRating('');
            }}
            className="mt-4 rounded-xl bg-royal-soft px-4 py-2 text-sm font-semibold text-royal"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}
