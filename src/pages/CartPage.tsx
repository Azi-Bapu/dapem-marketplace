import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp, formatNGN } from '../context';
import { PageHeader } from '../components/Layout';
import { PageSEO } from '../components/Cards';

type Mode = 'Delivery' | 'Pickup' | 'Group';

export const CartPage: React.FC = () => {
  const { cart, updateQty, removeFromCart, subtotal, placeOrder, clearCart } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('Delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [useLocation, setUseLocation] = useState(false);
  const [placing, setPlacing] = useState(false);

  const subtotalDel = mode === 'Delivery' ? 500 : 0;
  const grandTotal = subtotal + subtotalDel;

  // group items by vendor
  const grouped = cart.reduce<Record<string, { items: typeof cart; total: number }>>((acc, i) => {
    const k = i.vendor.id;
    if (!acc[k]) acc[k] = { items: [], total: 0 };
    acc[k].items.push(i);
    acc[k].total += i.product.price * i.qty;
    return acc;
  }, {});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Please tell us your name.';
    if (!phone.trim()) e.phone = 'Phone number required.';
    else if (phone.replace(/\D/g, '').length < 8) e.phone = 'Phone number looks too short.';
    if (mode === 'Delivery' && !address.trim() && !useLocation) e.address = 'Enter your delivery address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCheckout = async () => {
    if (!validate()) return;
    if (cart.length === 0) return;
    setPlacing(true);
    await new Promise(r => setTimeout(r, 500));
    const order = placeOrder({
      name,
      phone,
      address: useLocation ? '📍 Use current location' : address,
      mode: mode === 'Group' ? 'Delivery' : (mode as 'Delivery' | 'Pickup'),
    });
    setPlacing(false);
    navigate(`/track-order?code=${order.trackingCode}`);
  };

  return (
    <>
      <PageSEO title="Cart & Checkout" description="Review your order and check out." />
      <PageHeader
        eyebrow="Checkout"
        title="Order Delivery or Pickup"
        subtitle="Review your cart, choose your fulfillment method, and place your order."
      />

      <section className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-[1fr_420px] gap-8 items-start">
        {/* Left — modes + form */}
        <div className="space-y-5">
          {/* Modes */}
          <div className="grid grid-cols-3 gap-3">
            {([
              { k: 'Delivery', icon: '🚚', label: 'Delivery', sub: 'To your door' },
              { k: 'Pickup', icon: '📦', label: 'Pickup', sub: 'Grab it yourself' },
              { k: 'Group', icon: '👥', label: 'Group Order', sub: 'Friends chip in' },
            ] as const).map(m => {
              const active = mode === m.k;
              return (
                <button
                  key={m.k}
                  onClick={() => setMode(m.k)}
                  className={
                    'rounded-2xl p-4 text-left transition ring-2 ' +
                    (active
                      ? 'bg-orange-600 text-white ring-orange-600 shadow-lg shadow-orange-500/30'
                      : 'bg-white ring-stone-200 hover:ring-orange-400')
                  }
                >
                  <div className="text-2xl">{m.icon}</div>
                  <div className="mt-2 font-bold">{m.label}</div>
                  <div className={'text-xs ' + (active ? 'text-orange-100' : 'text-stone-500')}>{m.sub}</div>
                </button>
              );
            })}
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm">
            <h3 className="font-black text-lg text-stone-900">{mode === 'Pickup' ? 'Pickup Details' : 'Delivery Details'}</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Full Name</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Chioma Okafor"
                  className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
                />
                {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Phone Number</label>
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+234 801 234 5678"
                  className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
                />
                {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
              </div>
              {mode !== 'Pickup' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Delivery Address</label>
                  <input
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Street, area, city"
                    className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
                  />
                  {errors.address && <p className="text-xs text-rose-600 mt-1">{errors.address}</p>}
                  <button
                    type="button"
                    onClick={() => {
                      setUseLocation(true);
                      setAddress('📍 Using your current location');
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full"
                  >
                    📍 Detect My Location
                  </button>
                  <div
                    className={
                      'mt-3 rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition ' +
                      (useLocation ? 'border-emerald-500 bg-emerald-50' : 'border-emerald-600/30 bg-emerald-50/60')
                    }
                    onClick={() => {
                      setUseLocation(true);
                      setAddress('📍 Using your current location');
                    }}
                  >
                    <div className="text-3xl">📍</div>
                    <div className="mt-2 text-sm font-bold text-emerald-800">
                      {useLocation ? 'Location detected — delivering here.' : 'Click to use your current location'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Vendor split summary */}
          {Object.entries(grouped).length > 0 && (
            <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <h3 className="font-black text-lg text-stone-900">Orders by vendor</h3>
              <p className="text-xs text-stone-500">DAPEM splits multi-vendor carts automatically.</p>
              <div className="mt-4 space-y-3">
                {Object.values(grouped).map(({ items, total: vt }) => (
                  <div key={items[0].vendor.id} className="bg-orange-50 rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="h-8 w-8 rounded-xl bg-white grid place-items-center text-lg">{items[0].vendor.logoEmoji}</span>
                        <span className="font-bold text-sm text-stone-900">{items[0].vendor.name}</span>
                      </div>
                      <span className="font-bold text-orange-700 text-sm">{formatNGN(vt)}</span>
                    </div>
                    <div className="mt-2 text-xs text-stone-600 flex flex-wrap gap-1.5">
                      {items.map(i => <span key={i.productId} className="bg-white px-2 py-1 rounded-full">{i.product.name} × {i.qty}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right — Cart summary */}
        <aside className="lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-lg shadow-orange-500/5">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-8 w-8 rounded-xl bg-orange-100 text-orange-600 grid place-items-center">🛒</span>
              <h3 className="font-black text-lg text-stone-900">Your Cart</h3>
            </div>
            {cart.length === 0 ? (
              <div className="py-10 text-center">
                <div className="text-5xl mb-2">🍽️</div>
                <div className="font-bold text-stone-900">Your cart is empty</div>
                <p className="text-xs text-stone-500 mt-1">Browse the menu to add items.</p>
                <Link to="/menu" className="mt-4 inline-flex items-center gap-1 bg-orange-600 text-white font-bold px-5 py-3 rounded-2xl text-sm">Browse menu →</Link>
              </div>
            ) : (
              <>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.productId} className="flex items-center gap-3 py-3 border-b border-stone-100 last:border-0">
                      <div className="h-12 w-12 rounded-2xl bg-orange-50 grid place-items-center text-2xl shrink-0">{item.product.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-stone-900 truncate">{item.product.name}</div>
                        <div className="text-[11px] text-stone-500 truncate">{item.vendor.name}</div>
                        <div className="font-bold text-xs text-orange-600 mt-0.5">{formatNGN(item.product.price)}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQty(item.productId, item.qty - 1)}
                          className="h-7 w-7 rounded-full bg-orange-100 text-orange-700 font-bold hover:bg-orange-600 hover:text-white transition text-sm"
                        >−</button>
                        <span className="w-6 text-center text-sm font-bold">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.productId, item.qty + 1)}
                          className="h-7 w-7 rounded-full bg-orange-100 text-orange-700 font-bold hover:bg-orange-600 hover:text-white transition text-sm"
                        >+</button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="text-stone-400 hover:text-rose-600 text-sm font-bold"
                        aria-label="Remove"
                      >✕</button>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t-2 border-dashed border-stone-200 space-y-1.5 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span><span className="font-bold text-stone-900">{formatNGN(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>{mode === 'Delivery' ? 'Delivery Fee' : 'Pickup (no fee)'}</span>
                    <span className="font-bold text-stone-900">{mode === 'Delivery' ? formatNGN(500) : formatNGN(0)}</span>
                  </div>
                  <div className="flex justify-between text-base pt-2 mt-2 border-t border-stone-200">
                    <span className="font-black text-stone-900">Total</span>
                    <span className="font-black text-orange-600">{formatNGN(grandTotal)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={placing || cart.length === 0}
                  className="mt-5 w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition disabled:bg-stone-300 disabled:shadow-none flex items-center justify-center gap-2"
                >
                  {placing ? 'Placing order...' : `Checkout 🚀`}
                </button>
                <button
                  onClick={clearCart}
                  className="mt-2 w-full text-xs font-bold text-stone-500 hover:text-rose-600 py-2"
                >
                  Clear cart
                </button>
                <p className="text-[11px] text-stone-500 mt-3 text-center">
                  No account needed. You'll receive a tracking code instantly.
                </p>
              </>
            )}
          </div>
        </aside>
      </section>
    </>
  );
};

export default CartPage;
