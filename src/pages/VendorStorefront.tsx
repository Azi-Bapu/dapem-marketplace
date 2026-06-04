import React, { useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { findVendorById } from '../data';
import { useApp } from '../context';
import { ProductCard, PageSEO } from '../components/Cards';

const CATS: Array<'All' | 'Food' | 'Snacks' | 'Drinks'> = ['All', 'Food', 'Snacks', 'Drinks'];

export const VendorStorefront: React.FC = () => {
  const { id = '' } = useParams();
  const vendor = findVendorById(id);
  const { orders } = useApp();
  const [cat, setCat] = useState<typeof CATS[number]>('All');
  const [query, setQuery] = useState('');

  const averageFulfillment = useMemo(() => {
    if (!vendor) return 0;
    const durations = orders
      .filter(order => order.items.some(item => item.vendor.id === vendor.id))
      .map(order => {
        const completed = order.history.find(history => history.status === 'Completed');
        return completed ? completed.at - order.createdAt : null;
      })
      .filter((duration): duration is number => typeof duration === 'number' && duration > 0);
    if (durations.length === 0) return Math.round((vendor.deliveryMin + vendor.deliveryMax) / 2);
    return Math.max(1, Math.round(durations.reduce((sum, d) => sum + d, 0) / durations.length / 60000));
  }, [vendor, orders]);

  const filtered = useMemo(() => {
    if (!vendor) return [];
    const q = query.trim().toLowerCase();
    return vendor.products.filter(p => {
      if (cat !== 'All' && p.category !== cat) return false;
      if (q && !(p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [vendor, cat, query]);

  if (!vendor) {
    return (
      <section className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🤔</div>
        <h1 className="text-3xl font-black text-stone-900">Vendor not found</h1>
        <p className="mt-2 text-stone-600">This vendor page doesn't exist or has moved.</p>
        <Link to="/vendors" className="mt-6 inline-flex items-center gap-1 bg-orange-600 text-white font-bold px-6 py-3 rounded-2xl">Browse all vendors →</Link>
        <Navigate to="/vendors" replace />
      </section>
    );
  }

  return (
    <>
      <PageSEO title={vendor.name} description={vendor.tagline} />
      {/* Cover */}
      <section className="relative h-48 md:h-64" style={{ background: vendor.cover }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-end pb-6">
          <Link to="/vendors" className="absolute top-4 left-4 text-white/90 text-sm font-bold bg-white/10 backdrop-blur px-3 py-1.5 rounded-full ring-1 ring-white/30 hover:bg-white/20">← Back to vendors</Link>
          <div className="flex items-end gap-4">
            <div className="h-20 w-20 md:h-24 md:w-24 rounded-3xl bg-white grid place-items-center text-5xl ring-4 ring-white/30 shadow-2xl">
              {vendor.logoEmoji}
            </div>
            <div className="text-white pb-1">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-200">{vendor.category} · {vendor.cuisine}</div>
              <h1 className="text-3xl md:text-5xl font-black" style={{ fontFamily: 'Georgia, serif' }}>{vendor.name}</h1>
              <p className="text-orange-100 mt-1">{vendor.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info */}
      <section className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-xs ${vendor.open ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-600'}`}>
              <span className={`h-2 w-2 rounded-full ${vendor.open ? 'bg-emerald-500' : 'bg-stone-400'} animate-pulse`} />
              {vendor.open ? 'Open now' : 'Closed'}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs">⭐ {vendor.rating.toFixed(1)}</span>
            <span className="px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 font-bold text-xs">⏱ Avg. fulfillment {averageFulfillment} min</span>
            <span className="hidden md:inline px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 text-xs">📍 {vendor.location}</span>
            <span className="px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 font-bold text-xs">🕐 {vendor.hours}</span>
          </div>
          <Link to="/cart" className="inline-flex items-center gap-2 bg-orange-600 text-white font-bold px-5 py-2.5 rounded-2xl shadow hover:bg-orange-700">
            🛒 View Cart
          </Link>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-6 text-stone-600">
          <p>{vendor.description}</p>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={`Search ${vendor.name}'s menu...`}
            className="flex-1 min-w-[200px] max-w-md px-4 py-3 bg-white ring-2 ring-orange-100 focus:ring-orange-500 rounded-2xl outline-none text-sm"
          />
          <div className="flex gap-2">
            {CATS.map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={
                  'px-4 py-2.5 rounded-2xl text-sm font-bold transition ' +
                  (cat === c
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-orange-400')
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} vendor={vendor} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16 bg-white rounded-3xl ring-1 ring-stone-200">
              <div className="text-4xl mb-2">🍽️</div>
              <h3 className="font-bold text-stone-900">Nothing here yet.</h3>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default VendorStorefront;
