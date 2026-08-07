import React, { useMemo, useState } from 'react';
import { useApp } from '../context';
import { PageHeader } from '../components/Layout';
import { VendorCard, PageSEO } from '../components/Cards';

const CATEGORIES = ['All', 'Restaurant', 'Food Vendor', 'Snack Vendor', 'Beverage Vendor', 'Campus Business'];

export const VendorsPage: React.FC = () => {
  const { vendors } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<'rating' | 'fast' | 'cheap'>('rating');
  const [openOnly, setOpenOnly] = useState(false);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let list = vendors.filter(v => {
      if (category !== 'All' && v.category !== category) return false;
      if (s && !(v.name.toLowerCase().includes(s) || v.description.toLowerCase().includes(s) || v.cuisine.toLowerCase().includes(s))) return false;
      if (openOnly && !v.open) return false;
      return true;
    });
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === 'fast') list = [...list].sort((a, b) => a.deliveryMin - b.deliveryMin);
    if (sort === 'cheap') list = [...list].sort((a, b) => a.priceRange.length - b.priceRange.length);
    return list;
  }, [vendors, search, category, sort, openOnly]);

  return (
    <>
      <PageSEO title="Vendors" description="Browse all DAPEM food vendors on campus." />
      <PageHeader
        eyebrow="Marketplace"
        title="All Vendors"
        subtitle="Every vendor runs their own digital storefront. Browse, filter, and find your favourite."
      />
      <section className="max-w-7xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="bg-white rounded-3xl p-5 ring-1 ring-orange-100 shadow-sm grid md:grid-cols-[1fr_auto_auto_auto] gap-3 items-center">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500">🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search vendors, cuisines, locations..."
              className="w-full pl-12 pr-4 py-3 bg-orange-50 rounded-2xl outline-none focus:ring-2 focus:ring-orange-400 text-sm"
            />
          </div>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="px-4 py-3 bg-orange-50 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-400"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select
            value={sort}
            onChange={e => setSort(e.target.value as typeof sort)}
            className="px-4 py-3 bg-orange-50 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="rating">Top Rated</option>
            <option value="fast">Fastest Delivery</option>
            <option value="cheap">Lowest Price</option>
          </select>
          <label className="flex items-center gap-2 px-4 py-3 bg-orange-50 rounded-2xl text-sm font-semibold cursor-pointer select-none">
            <input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} className="accent-orange-600" />
            Open now
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={
                'px-3 py-1.5 text-xs font-semibold rounded-full transition ' +
                (category === c
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-orange-400')
              }
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-3 text-sm text-stone-500">
          Showing <span className="font-bold text-stone-900">{filtered.length}</span> of {vendors.length} vendors
        </div>

        {/* Grid */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(v => <VendorCard key={v.id} vendor={v} />)}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl ring-1 ring-stone-200">
              <div className="text-5xl mb-3">🔎</div>
              <h3 className="font-bold text-stone-900">No vendors match your filters.</h3>
              <p className="text-sm text-stone-500 mt-1">Try widening your search.</p>
            </div>
          )}
        </div>

        {/* Onboarding CTA */}
        <div className="mt-12 bg-gradient-to-br from-stone-900 via-orange-900 to-orange-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-yellow-400/20 blur-3xl" />
          <div className="relative grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] bg-white/10 ring-1 ring-white/20 px-3 py-1 rounded-full">For Vendors</span>
              <h3 className="mt-3 text-3xl md:text-4xl font-black" style={{ fontFamily: 'Georgia, serif' }}>
                Bring your kitchen online — in minutes.
              </h3>
              <p className="mt-3 text-orange-100 max-w-xl">
                Create your DAPEM storefront, upload your menu, and start receiving orders instantly. No setup fees, no technical work.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default VendorsPage;
