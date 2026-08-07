import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, formatNGN } from '../context';
import type { Product, Vendor } from '../data';

export const ProductCard: React.FC<{ product: Product; vendor: Vendor }> = ({ product, vendor }) => {
  const { addToCart, updateQty, cart } = useApp();
  const inCart = cart.find(i => i.productId === product.id);
  const outOfStock = product.stock <= 0;
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-3xl shadow-sm ring-1 ring-stone-200/60 hover:shadow-xl hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col">
      <div
        className="relative h-36 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 grid place-items-center"
        style={{ background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)' }}
      >
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="text-6xl transform group-hover:scale-110 transition-transform">{product.emoji}</div>
        )}
        <button
          onClick={() => setLiked(l => !l)}
          className="absolute top-3 right-3 h-8 w-8 grid place-items-center rounded-full bg-white/80 hover:bg-white shadow hover:scale-110 transition"
          aria-label="Save"
        >
          <span className={liked ? 'text-rose-500' : 'text-stone-400'}>
            {liked ? '💜' : '🤍'}
          </span>
        </button>
        {product.popular && !product.imageUrl && (
          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-orange-600 text-white px-2 py-1 rounded-full shadow">
            Popular
          </span>
        )}
        {outOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm grid place-items-center">
            <span className="text-xs font-bold uppercase text-stone-600 bg-stone-100 px-3 py-1.5 rounded-full">
              Out of stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-stone-900 leading-tight">{product.name}</h3>
        <p className="text-xs text-stone-500 mt-1 leading-relaxed flex-1">{product.description}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="text-lg font-black text-orange-600">{formatNGN(product.price)}</div>
          {inCart ? (
            <div className="flex items-center gap-1">
              <button
                onClick={() => updateQty(product.id, inCart.qty - 1)}
                className="h-8 w-8 rounded-full bg-orange-100 text-orange-600 font-bold hover:bg-orange-600 hover:text-white transition"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-bold">{inCart.qty}</span>
              <button
                onClick={() => updateQty(product.id, inCart.qty + 1)}
                className="h-8 w-8 rounded-full bg-orange-100 text-orange-600 font-bold hover:bg-orange-600 hover:text-white transition"
              >
                +
              </button>
            </div>
          ) : (
            <button
              disabled={outOfStock}
              onClick={() => addToCart(product, vendor)}
              className="h-9 w-9 grid place-items-center rounded-full bg-orange-600 text-white font-bold shadow-md hover:bg-orange-700 hover:scale-105 transition disabled:bg-stone-300 disabled:hover:scale-100 disabled:cursor-not-allowed"
              aria-label={`Add ${product.name} to cart`}
            >
              +
            </button>
          )}
        </div>
        <div className="mt-2 text-[11px] text-stone-500">
          From <Link to={`/vendor/${vendor.id}`} className="font-semibold text-stone-700 hover:text-orange-600">{vendor.name}</Link>
        </div>
      </div>
    </div>
  );
};

export const VendorCard: React.FC<{ vendor: Vendor }> = ({ vendor }) => {
  const { orders } = useApp();
  const activeStatuses = new Set(['Pending', 'Accepted', 'Preparing', 'Ready', 'Out for Delivery']);
  const vendorOrders = orders.filter(order => order.items.some(item => item.vendor.id === vendor.id));
  const activeOrders = vendorOrders.filter(order => activeStatuses.has(order.status)).length;
  const completedDurations = vendorOrders
    .map(order => {
      const completed = order.history.find(history => history.status === 'Completed');
      return completed ? completed.at - order.createdAt : null;
    })
    .filter((duration): duration is number => typeof duration === 'number' && duration > 0);
  const averageFulfillment = completedDurations.length > 0
    ? Math.max(1, Math.round(completedDurations.reduce((sum, duration) => sum + duration, 0) / completedDurations.length / 60000))
    : Math.round((vendor.deliveryMin + vendor.deliveryMax) / 2);

  return (
    <Link
      to={`/vendor/${vendor.id}`}
      className="group block bg-white rounded-3xl ring-1 ring-stone-200 overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="relative h-32" style={{ background: vendor.cover }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="inline-flex h-12 w-12 rounded-2xl bg-white text-2xl grid place-items-center shadow-lg ring-4 ring-white/30">
            {vendor.logoEmoji}
          </span>
          <div className="text-white">
            <div className="text-xs opacity-80">{vendor.cuisine}</div>
            <div className="font-bold leading-tight">{vendor.name}</div>
          </div>
        </div>
        <span className={`absolute top-3 right-3 text-[10px] font-bold uppercase px-2 py-1 rounded-full ${vendor.open ? 'bg-emerald-500 text-white' : 'bg-stone-200 text-stone-700'}`}>
          {vendor.open ? 'Open now' : 'Closed'}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-stone-900 group-hover:text-orange-600 transition-colors">{vendor.name}</h3>
            <p className="text-xs text-stone-500 mt-1 line-clamp-2">{vendor.tagline}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-3xl font-black text-orange-600 leading-none">{activeOrders}</div>
            <div className="text-[10px] font-bold uppercase text-stone-500">active orders</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-2xl bg-amber-50 px-3 py-2">
            <div className="font-black text-amber-700">⭐ {vendor.rating.toFixed(1)}</div>
            <div className="text-stone-500">rating</div>
          </div>
          <div className="rounded-2xl bg-orange-50 px-3 py-2">
            <div className="font-black text-orange-700">{averageFulfillment} min</div>
            <div className="text-stone-500">avg fulfillment</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export const NotificationPanel: React.FC = () => {
  const { notifications, dismissNotification } = useApp();
  return (
    <div className="fixed top-20 right-4 z-50 w-80 space-y-2">
      {notifications.map(n => (
        <div
          key={n.id}
          onClick={() => dismissNotification(n.id)}
          className="bg-white ring-1 ring-orange-200 shadow-lg rounded-2xl p-4 cursor-pointer hover:shadow-xl transition animate-slide-in"
        >
          <div className="flex items-start gap-3">
            <span className="h-9 w-9 grid place-items-center rounded-full bg-orange-100 text-orange-600 text-lg">🛎️</span>
            <div className="flex-1">
              <div className="font-bold text-sm text-stone-900">{n.title}</div>
              <div className="text-xs text-stone-500 mt-0.5">{n.message}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const PageSEO: React.FC<{ title: string; description?: string }> = ({ title, description }) => {
  React.useEffect(() => {
    document.title = `${title} — DAPEM`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta && description) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);
  return null;
};
