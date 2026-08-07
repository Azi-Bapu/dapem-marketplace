import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context';
import { VendorCard, PageSEO } from '../components/Cards';

export const HomePage: React.FC = () => {
  const { vendors, orders } = useApp();
  const totalCustomers = 5000 + orders.length * 7;
  const rating = 4.9;
  const dishes = useMemo(() => vendors.reduce((a, v) => a + v.products.length, 0), [vendors]);
  const leastBusyOpenVendors = useMemo(() => {
    const activeStatuses = new Set(['Pending', 'Accepted', 'Preparing', 'Ready', 'Out for Delivery']);

    return vendors
      .filter(vendor => vendor.open)
      .map(vendor => {
        const activeVendorOrders = orders.filter(
          order =>
            activeStatuses.has(order.status) &&
            order.items.some(item => item.vendor.id === vendor.id),
        );
        const queueItems = activeVendorOrders.reduce(
          (sum, order) =>
            sum +
            order.items
              .filter(item => item.vendor.id === vendor.id)
              .reduce((itemSum, item) => itemSum + item.qty, 0),
          0,
        );

        const completedDurations = orders
          .filter(order => order.items.some(item => item.vendor.id === vendor.id))
          .map(order => {
            const completed = order.history.find(history => history.status === 'Completed');
            return completed ? completed.at - order.createdAt : null;
          })
          .filter((duration): duration is number => typeof duration === 'number' && duration > 0);
        const averageFulfillment = completedDurations.length > 0
          ? Math.max(1, Math.round(completedDurations.reduce((sum, duration) => sum + duration, 0) / completedDurations.length / 60000))
          : Math.round((vendor.deliveryMin + vendor.deliveryMax) / 2);

        return { vendor, activeOrders: activeVendorOrders.length, queueItems, averageFulfillment };
      })
      .sort(
        (a, b) =>
          a.activeOrders - b.activeOrders ||
          a.queueItems - b.queueItems ||
          a.vendor.deliveryMin - b.vendor.deliveryMin,
      )
      .slice(0, 4);
  }, [vendors, orders]);

  return (
    <>
      <PageSEO title="Home" description="DAPEM — multi-vendor campus food marketplace." />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 50%, #fbbf24 100%)' }} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.35),transparent_60%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400 text-stone-900 text-xs font-bold tracking-wide uppercase px-3 py-1.5">
              🇳🇬 Authentic Nigerian Flavours
            </span>
            <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05]" style={{ fontFamily: 'Georgia, serif' }}>
              A Home Away <br />
              From <span className="text-orange-300">Home</span>
            </h1>
            <p className="mt-3 text-xl italic text-yellow-200" style={{ fontFamily: 'Georgia, serif' }}>
              Naija taste, fast delivery.
            </p>
            <p className="mt-5 text-base md:text-lg text-orange-50/90 max-w-xl leading-relaxed">
              From mama's Jollof rice to fresh Pounded yam — we bring the real taste of Nigeria straight to your door. Hot, fresh, and delivered with love.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/vendors" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur hover:bg-white/20 text-white font-bold rounded-2xl px-6 py-3.5 ring-2 ring-white/60 transition">
                📍 Explore Vendors
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { v: `${(totalCustomers / 1000).toFixed(1)},000+`, l: 'Happy Customers' },
                { v: '30 min', l: 'Avg. Delivery' },
                { v: `${rating.toFixed(1)} ⭐`, l: 'Customer Rating' },
                { v: `${dishes}+`, l: 'Naija Dishes' },
              ].map(s => (
                <div key={s.l} className="bg-white/10 backdrop-blur rounded-2xl px-4 py-3 ring-1 ring-white/20">
                  <div className="text-2xl font-black text-white">{s.v}</div>
                  <div className="text-[11px] text-orange-100 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="mb-4 flex items-center justify-between text-white">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.25em] text-orange-100">Live vendor traffic</div>
                <div className="text-2xl font-black" style={{ fontFamily: 'Georgia, serif' }}>Open and least busy now</div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-100 ring-1 ring-emerald-200/40">
                <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
                Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {leastBusyOpenVendors.map(({ vendor, activeOrders, averageFulfillment }, i) => (
                <Link
                  to={`/vendor/${vendor.id}`}
                  key={vendor.id}
                  className="animate-traffic-focus bg-white/95 rounded-3xl p-5 shadow-2xl ring-1 ring-black/10 hover:-translate-y-1 hover:shadow-orange-950/30 transition-transform"
                  style={{ animationDelay: `${i * 140}ms` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-600">Current queue</div>
                      <div className="mt-2 text-6xl font-black leading-none text-orange-600">{activeOrders}</div>
                      <div className="text-xs font-bold uppercase text-stone-500">active orders</div>
                    </div>
                    <span className="h-14 w-14 rounded-2xl bg-orange-100 grid place-items-center text-3xl shadow-inner">
                      {vendor.logoEmoji}
                    </span>
                  </div>
                  <div className="mt-4 text-xl font-black text-stone-900 leading-tight">{vendor.name}</div>
                  <div className="mt-3 rounded-2xl bg-amber-50 px-3 py-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-stone-500">Avg fulfillment</div>
                    <div className="text-2xl font-black text-amber-700">{averageFulfillment} min</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pick your path */}
      <section className="max-w-5xl mx-auto px-4 py-14 -mt-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-5">
          <Link to="/vendor-sign-in" className="group relative bg-white rounded-3xl p-7 ring-1 ring-stone-200 hover:ring-orange-400 hover:shadow-xl transition shadow-lg">
            <div className="h-14 w-14 rounded-2xl bg-orange-100 text-orange-600 grid place-items-center text-2xl">🏪</div>
            <h3 className="mt-4 text-xl font-black text-stone-900">For Vendors</h3>
            <p className="text-sm text-stone-600 mt-2">Manage your restaurant, view orders and update your menu in real-time. Join DAPEM and reach thousands of hungry students.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-orange-600 group-hover:gap-2 transition-all">Vendor Sign In →</span>
          </Link>
          <Link to="/menu" className="group relative bg-white rounded-3xl p-7 ring-1 ring-stone-200 hover:ring-orange-400 hover:shadow-xl transition shadow-lg">
            <div className="h-14 w-14 rounded-2xl bg-amber-100 text-amber-700 grid place-items-center text-2xl">🍛</div>
            <h3 className="mt-4 text-xl font-black text-stone-900">Order Food</h3>
            <p className="text-sm text-stone-600 mt-2">Browse restaurants and order your favourite Naija dishes. No account needed — just pick, pay, and track live.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-orange-600 group-hover:gap-2 transition-all">Browse Menu →</span>
          </Link>
        </div>
      </section>

      {/* Vendors grid */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">Featured Vendors</span>
            <h2 className="text-3xl md:text-4xl font-black text-stone-900 mt-1" style={{ fontFamily: 'Georgia, serif' }}>
              Meet the <span className="text-orange-600">Vendors</span>
            </h2>
            <p className="text-stone-600 mt-2">Every vendor runs their own digital storefront on DAPEM.</p>
          </div>
          <Link to="/vendors" className="font-bold text-orange-600 hover:gap-2 inline-flex items-center gap-1 transition-all">See all vendors →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vendors.slice(0, 6).map(v => (
            <VendorCard key={v.id} vendor={v} />
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { v: vendors.length, l: 'Active Vendors' },
            { v: dishes, l: 'Menu Items' },
            { v: `${rating.toFixed(1)}★`, l: 'Avg. Rating' },
            { v: '24/7', l: 'Order Tracking' },
          ].map(s => (
            <div key={s.l}>
              <div className="text-3xl md:text-4xl font-black">{s.v}</div>
              <div className="text-xs uppercase tracking-wider text-orange-100 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
