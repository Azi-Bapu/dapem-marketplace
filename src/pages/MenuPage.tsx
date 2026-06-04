import React, { useMemo, useState } from 'react';
import { useApp, formatNGN } from '../context';
import { PageHeader } from '../components/Layout';
import { ProductCard, PageSEO } from '../components/Cards';
import type { Product, Vendor } from '../data';

const CATEGORIES: Array<'All' | 'Food' | 'Snacks' | 'Drinks'> = ['All', 'Food', 'Snacks', 'Drinks'];

const recommended = ['Jollof Rice', 'Pounded Yam & Egusi', 'Egg Roll', 'Hollandia Yogurt', 'Jollof Spaghetti'];

export const MenuPage: React.FC = () => {
  const { vendors } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | 'Food' | 'Snacks' | 'Drinks'>('All');
  const [portion, setPortion] = useState(50); // 0..100
  const [extraProtein, setExtraProtein] = useState(0); // 0..3

  const allItems = useMemo<{ product: Product; vendor: Vendor }[]>(() => {
    return vendors.flatMap(v => v.products.map(p => ({ product: p, vendor: v })));
  }, [vendors]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return allItems.filter(i => {
      if (category !== 'All' && i.product.category !== category) return false;
      if (s && !(i.product.name.toLowerCase().includes(s) ||
                 i.product.description.toLowerCase().includes(s) ||
                 i.vendor.name.toLowerCase().includes(s))) return false;
      return true;
    });
  }, [allItems, search, category]);

  const portionLabel = portion < 33 ? 'Small' : portion < 66 ? 'Regular' : 'Large';
  const proteinLabel = extraProtein === 0 ? 'None' : extraProtein === 1 ? 'Chicken' : extraProtein === 2 ? 'Beef' : 'Double';
  const estimatedPrice = 800 + Math.round(portion / 100 * 800) + extraProtein * 400;

  return (
    <>
      <PageSEO title="Menu" description="Browse Naija favourites — food, snacks, and drinks from campus vendors." />
      <PageHeader
        eyebrow="Our Menu"
        title="Naija Favourites"
        subtitle="From swallows to snacks, drinks to delicacies — all your favourites, right here."
      />
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-[1fr_320px] gap-8 items-start">
          <div>
            {/* Search */}
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-orange-500">🔍</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for Jollof, Suya, Doughnut..."
                className="w-full pl-14 pr-6 py-4 bg-white ring-2 ring-orange-200 focus:ring-orange-500 rounded-3xl text-stone-800 placeholder:text-stone-400 outline-none text-base shadow-sm"
              />
            </div>

            {/* Categories */}
            <div className="mt-5 flex flex-wrap gap-3">
              {CATEGORIES.map(c => {
                const active = category === c;
                const label: Record<typeof c, { label: string; emoji: string }> = {
                  All: { label: 'All', emoji: '✨' },
                  Food: { label: 'Food', emoji: '🍛' },
                  Snacks: { label: 'Snacks', emoji: '🍪' },
                  Drinks: { label: 'Drinks', emoji: '🥤' },
                };
                return (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={
                      'inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-bold transition-colors text-sm ' +
                      (active
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-500/30'
                        : 'bg-white text-stone-800 ring-2 ring-orange-500 hover:bg-orange-500 hover:text-white')
                    }
                  >
                    <span>{label[c].emoji}</span> {label[c].label}
                  </button>
                );
              })}
            </div>

            {/* Recommended */}
            <div className="mt-6">
              <div className="text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">⭐ Recommended for you:</div>
              <div className="flex flex-wrap gap-2">
                {recommended.map(r => (
                  <button
                    key={r}
                    onClick={() => setSearch(r)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full bg-orange-100 text-orange-700 hover:bg-orange-500 hover:text-white transition"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Products grid */}
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map(({ product, vendor }) => (
                <ProductCard key={product.id} product={product} vendor={vendor} />
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-20 bg-white rounded-3xl ring-1 ring-stone-200">
                  <div className="text-5xl mb-3">🍽️</div>
                  <h3 className="font-bold text-stone-900">No items match your search.</h3>
                  <p className="text-sm text-stone-500 mt-1">Try a different keyword or category.</p>
                </div>
              )}
            </div>
          </div>

          {/* Side panel — build your portion */}
          <aside className="sticky top-24">
            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-orange-500/10 ring-1 ring-orange-100">
              <div className="flex items-center gap-2">
                <span className="h-10 w-10 rounded-2xl bg-orange-100 text-orange-600 grid place-items-center text-lg">🧑‍🍳</span>
                <div>
                  <h3 className="font-black text-lg text-stone-900">Build Your Own Portion</h3>
                  <p className="text-xs text-stone-500">Swipe to adjust portions to your satisfaction</p>
                </div>
              </div>
              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-stone-800">Portion Size</span>
                    <span className="font-bold text-orange-600">{portionLabel}</span>
                  </div>
                  <input
                    type="range" min={0} max={100} value={portion}
                    onChange={e => setPortion(parseInt(e.target.value))}
                    className="w-full accent-orange-600 mt-2"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-stone-800">Extra Protein</span>
                    <span className="font-bold text-orange-600">{proteinLabel}</span>
                  </div>
                  <input
                    type="range" min={0} max={3} value={extraProtein}
                    onChange={e => setExtraProtein(parseInt(e.target.value))}
                    className="w-full accent-orange-600 mt-2"
                  />
                </div>
                <div className="pt-4 border-t border-orange-100">
                  <div className="text-xs text-stone-500 font-semibold">Estimated Price</div>
                  <div className="text-2xl font-black text-stone-900">{formatNGN(estimatedPrice)}</div>
                </div>
              </div>
            </div>

            <div className="mt-5 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-3xl p-6 shadow-lg">
              <div className="text-2xl font-black">Hungry now? 🍜</div>
              <p className="text-sm text-orange-50 mt-2">Top vendors deliver in under 30 minutes on average.</p>
              <a href="#top" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-white underline-offset-2 hover:underline">Browse vendors →</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default MenuPage;
