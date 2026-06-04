import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useApp, formatNGN } from '../context';
import { PageHeader } from '../components/Layout';
import { PageSEO } from '../components/Cards';
import type { Order, OrderStatus } from '../context';

const DELIVERY_STATUS_ORDER: OrderStatus[] = [
  'Pending',
  'Accepted',
  'Preparing',
  'Ready',
  'Out for Delivery',
  'Delivered',
  'Completed',
];

const PICKUP_STATUS_ORDER: OrderStatus[] = [
  'Pending',
  'Accepted',
  'Preparing',
  'Ready',
  'Completed',
];

const STATUS_ICONS: Record<OrderStatus, string> = {
  Pending: '⏳',
  Accepted: '✅',
  Preparing: '👨‍🍳',
  Ready: '🧺',
  'Out for Delivery': '🛵',
  Delivered: '📦',
  Completed: '🎉',
  Cancelled: '❌',
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  Pending: 'bg-amber-500',
  Accepted: 'bg-sky-500',
  Preparing: 'bg-indigo-500',
  Ready: 'bg-violet-500',
  'Out for Delivery': 'bg-orange-500',
  Delivered: 'bg-emerald-500',
  Completed: 'bg-emerald-600',
  Cancelled: 'bg-rose-500',
};

const formatTime = (ts: number) =>
  new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const formatDate = (ts: number) =>
  new Date(ts).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

const minsAgo = (ts: number) => {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  return `${Math.floor(m / 60)}h ${m % 60}m ago`;
};

export const TrackOrderPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const { getOrderByTrackingCode, orders } = useApp();
  const [code, setCode] = useState(params.get('code') || '');
  const [submitted, setSubmitted] = useState(!!params.get('code'));

  useEffect(() => {
    if (params.get('code')) setCode(params.get('code') || '');
  }, [params]);

  const order: Order | undefined = useMemo(() => {
    if (!code.trim()) return undefined;
    return getOrderByTrackingCode(code);
  }, [code, orders]);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    setSubmitted(true);
    setParams(code ? { code: code.trim().toUpperCase() } : {});
  };

  const statusOrder = order && order.customer.mode === 'Pickup' ? PICKUP_STATUS_ORDER : DELIVERY_STATUS_ORDER;
  const activeIdx = order ? statusOrder.indexOf(order.status) : -1;

  return (
    <>
      <PageSEO title="Track Order" description="Track your DAPEM orders live." />
      <PageHeader
        eyebrow="Live Tracking"
        title="Where's my order?"
        subtitle="Enter your tracking code to see real-time progress — no account needed."
      />

      <section className="max-w-5xl mx-auto px-4 py-10">
        <form onSubmit={handleSearch} className="bg-white rounded-3xl p-5 ring-1 ring-stone-200 shadow-sm grid md:grid-cols-[1fr_auto] gap-3 items-center">
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-orange-500 text-lg">🛰️</span>
            <input
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase())}
              placeholder="DAP-XXXX-XXXX-XXXX"
              className="w-full pl-14 pr-4 py-4 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 font-mono tracking-widest text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-7 py-4 rounded-2xl shadow-md transition whitespace-nowrap"
          >
            Track Order
          </button>
        </form>

        {orders.length > 0 && !submitted && (
          <div className="mt-6 bg-white rounded-3xl p-5 ring-1 ring-stone-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-black text-stone-900">Recent orders</h3>
              <span className="text-xs text-stone-500">Tap any to track</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {orders.slice(0, 4).map(o => (
                <button
                  key={o.id}
                  onClick={() => {
                    setCode(o.trackingCode);
                    setSubmitted(true);
                    setParams({ code: o.trackingCode });
                  }}
                  className="text-left bg-orange-50 hover:bg-orange-100 rounded-2xl p-4 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-orange-700">{o.trackingCode}</span>
                    <span className={`text-[10px] text-white font-bold px-2 py-1 rounded-full ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                  </div>
                  <div className="text-sm font-bold text-stone-900 mt-1">{o.items.map(i => i.product.name).join(', ')}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{formatNGN(o.total)} · {minsAgo(o.createdAt)}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result */}
        <div className="mt-8">
          {!submitted ? (
            <div className="text-center py-14 bg-white rounded-3xl ring-1 ring-stone-200">
              <div className="text-5xl mb-3">🛰️</div>
              <h3 className="font-black text-stone-900 text-xl">Enter a tracking code to begin.</h3>
              <p className="text-sm text-stone-500 mt-1">You'll find it on your order confirmation.</p>
            </div>
          ) : order ? (
            <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">
              {/* Progress */}
              <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-stone-500">Tracking Code</div>
                    <div className="font-mono text-lg font-black text-orange-600 tracking-wider">{order.trackingCode}</div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 text-white font-bold text-xs px-3 py-1.5 rounded-full ${STATUS_COLORS[order.status]}`}>
                    {STATUS_ICONS[order.status]} {order.status}
                  </span>
                </div>
                <div className="mt-6">
                  {/* Stepper */}
                  <div className="relative">
                    <div className="absolute left-0 right-0 top-6 h-1 bg-stone-200 rounded-full" />
                    <div
                      className="absolute left-0 top-6 h-1 bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full transition-all duration-700"
                      style={{ width: `${Math.max(4, (activeIdx / (statusOrder.length - 1)) * 100)}%` }}
                    />
                    <div className="relative grid gap-1" style={{ gridTemplateColumns: `repeat(${statusOrder.length}, minmax(0, 1fr))` }}>
                      {statusOrder.map((s, idx) => {
                        const reached = idx <= activeIdx;
                        return (
                          <div key={s} className="text-center">
                            <div
                              className={
                                'mx-auto h-12 w-12 rounded-full grid place-items-center text-lg ring-4 ring-white shadow ' +
                                (reached ? STATUS_COLORS[s] + ' text-white' : 'bg-stone-200 text-stone-500')
                              }
                            >
                              {reached ? STATUS_ICONS[s] : idx}
                            </div>
                            <div className={'text-[10px] font-bold mt-2 ' + (reached ? 'text-stone-900' : 'text-stone-400')}>
                              {s}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* History */}
                <div className="mt-8 border-t border-stone-200 pt-6">
                  <h4 className="font-black text-stone-900 mb-3">Order Timeline</h4>
                  <ol className="relative border-l-2 border-orange-100 pl-6 space-y-5">
                    {[...order.history].reverse().map((h, i) => (
                      <li key={h.at + h.status + i} className="relative">
                        <span className={`absolute -left-[33px] top-1 h-4 w-4 rounded-full ring-4 ring-white ${STATUS_COLORS[h.status]}`} />
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-stone-900">{STATUS_ICONS[h.status]} {h.status}</span>
                          <span className="text-[11px] text-stone-500">— {formatTime(h.at)} · {formatDate(h.at)}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 bg-emerald-50 ring-1 ring-emerald-200 rounded-2xl p-4 text-sm text-emerald-900 flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <div className="font-bold">No page refresh required.</div>
                    <div className="text-emerald-800/80 text-xs mt-0.5">DAPEM updates your order in real-time. Keep this tab open to watch it live.</div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <aside className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm">
                <h3 className="font-black text-stone-900 mb-4">Order Summary</h3>
                <div className="text-xs text-stone-500 mb-2">Items</div>
                <div className="space-y-2 mb-4">
                  {order.items.map(i => (
                    <div key={i.productId} className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-orange-50 grid place-items-center text-lg shrink-0">{i.product.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-stone-900 truncate">{i.product.name}</div>
                        <div className="text-[11px] text-stone-500">{i.vendor.name} · × {i.qty}</div>
                      </div>
                      <div className="text-sm font-bold text-orange-600">{formatNGN(i.product.price * i.qty)}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-stone-200 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-stone-600">Subtotal</span><span className="font-bold">{formatNGN(order.subtotal)}</span></div>
                  <div className="flex justify-between"><span className="text-stone-600">{order.customer.mode === 'Delivery' ? 'Delivery' : 'Pickup'}</span><span className="font-bold">{formatNGN(order.deliveryFee)}</span></div>
                  <div className="flex justify-between pt-2 border-t border-stone-200"><span className="font-black text-stone-900">Total</span><span className="font-black text-orange-600 text-lg">{formatNGN(order.total)}</span></div>
                </div>
                <div className="mt-5 bg-orange-50 rounded-2xl p-4 text-sm space-y-2">
                  <div><span className="font-bold text-stone-900">Customer:</span> {order.customer.name}</div>
                  <div><span className="font-bold text-stone-900">Phone:</span> {order.customer.phone}</div>
                  <div><span className="font-bold text-stone-900">Mode:</span> {order.customer.mode}</div>
                  {order.customer.mode === 'Delivery' && (<div><span className="font-bold text-stone-900">Address:</span> {order.customer.address}</div>)}
                  <div className="text-xs text-stone-500 pt-1">Placed {formatDate(order.createdAt)} at {formatTime(order.createdAt)}</div>
                </div>
                <Link to="/vendors" className="mt-4 block text-center bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-2xl transition">Order something else →</Link>
              </aside>
            </div>
          ) : (
            <div className="text-center py-14 bg-white rounded-3xl ring-1 ring-rose-200">
              <div className="text-5xl mb-3">🔎</div>
              <h3 className="font-black text-stone-900 text-xl">We couldn't find that order.</h3>
              <p className="text-sm text-stone-500 mt-1">Double-check your tracking code (it starts with <code className="font-mono bg-stone-100 px-1 rounded">DAP-</code>).</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default TrackOrderPage;
