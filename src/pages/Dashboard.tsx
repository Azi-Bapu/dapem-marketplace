import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, formatNGN } from '../context';
import { PageHeader } from '../components/Layout';
import { PageSEO } from '../components/Cards';
import type { OrderStatus } from '../context';
import type { Product } from '../data';

type Tab = 'overview' | 'orders' | 'products' | 'analytics';
const STATUS_FLOW: OrderStatus[] = ['Pending', 'Accepted', 'Preparing', 'Ready', 'Completed'];

type ProductDraft = {
  name: string;
  price: string;
  stock: string;
  description: string;
  category: Product['category'];
  emoji: string;
  imageUrl: string;
};

const createEmptyProductDraft = (): ProductDraft => ({
  name: '',
  price: '',
  stock: '',
  description: '',
  category: 'Food',
  emoji: '🍽️',
  imageUrl: '',
});

export const Dashboard: React.FC = () => {
  const {
    vendors,
    activeVendorId,
    setActiveVendor,
    getVendorOrders,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    notify,
  } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<ProductDraft>(() => createEmptyProductDraft());

  const vendor = useMemo(() => vendors.find(v => v.id === activeVendorId) || vendors[0], [vendors, activeVendorId]);
  const vendorOrders = useMemo(() => getVendorOrders(vendor.id), [vendor.id, getVendorOrders]);

  const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const revenueToday = vendorOrders.filter(o => o.createdAt > dayAgo)
    .reduce((a, o) => a + o.items.reduce((s, i) => s + i.product.price * i.qty, 0), 0);
  const revenueWeek = vendorOrders.filter(o => o.createdAt > weekAgo)
    .reduce((a, o) => a + o.items.reduce((s, i) => s + i.product.price * i.qty, 0), 0);
  const orderCount = vendorOrders.length;
  const avgOrderValue = orderCount > 0 ? revenueWeek / orderCount : 0;

  const mostOrdered = useMemo(() => {
    const counts: Record<string, { product: typeof vendor.products[0]; qty: number }> = {};
    vendorOrders.forEach(o => o.items.forEach(i => {
      if (!counts[i.productId]) counts[i.productId] = { product: i.product, qty: 0 };
      counts[i.productId].qty += i.qty;
    }));
    return Object.values(counts).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [vendorOrders]);

  const lowStock = vendor.products.filter(p => p.stock > 0 && p.stock <= 10);
  const outOfStock = vendor.products.filter(p => p.stock === 0);

  const last7 = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
      const start = d.getTime(); const end = start + 24 * 60 * 60 * 1000;
      const rev = vendorOrders.filter(o => o.createdAt >= start && o.createdAt < end)
        .reduce((a, o) => a + o.items.reduce((s, i) => s + i.product.price * i.qty, 0), 0);
      days.push({ label: d.toLocaleDateString([], { weekday: 'short' }), revenue: rev });
    }
    return days;
  }, [vendorOrders]);

  const maxRev = Math.max(1, ...last7.map(d => d.revenue));

  const tabs: { k: Tab; l: string; icon: string }[] = [
    { k: 'overview', l: 'Overview', icon: '🏪' },
    { k: 'orders', l: `Orders (${vendorOrders.length})`, icon: '📋' },
    { k: 'products', l: `Products (${vendor.products.length})`, icon: '🍽️' },
    { k: 'analytics', l: 'Analytics', icon: '📊' },
  ];

  const advanceOrder = (orderId: string, current: OrderStatus) => {
    const idx = STATUS_FLOW.indexOf(current);
    const next = STATUS_FLOW[Math.min(idx + 1, STATUS_FLOW.length - 1)];
    if (next) updateOrderStatus(orderId, next);
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProductForm(createEmptyProductDraft());
  };

  const startEditingProduct = (product: Product) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      price: String(product.price),
      stock: String(product.stock),
      description: product.description,
      category: product.category,
      emoji: product.emoji,
      imageUrl: product.imageUrl || '',
    });
  };

  const handleProductImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProductForm(form => ({ ...form, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = (event: React.FormEvent) => {
    event.preventDefault();
    const name = productForm.name.trim();
    if (!name) {
      notify('Missing product name', 'Add a product name before saving.');
      return;
    }

    const productPayload: Omit<Product, 'id'> = {
      name,
      description: productForm.description.trim() || 'Freshly prepared and ready to order.',
      price: Math.max(0, Number(productForm.price) || 0),
      stock: Math.max(0, Number(productForm.stock) || 0),
      category: productForm.category,
      emoji: productForm.emoji.trim() || '🍽️',
      imageUrl: productForm.imageUrl || undefined,
    };

    if (editingProductId) {
      updateProduct(vendor.id, editingProductId, productPayload);
    } else {
      addProduct(vendor.id, productPayload);
    }
    resetProductForm();
  };

  return (
    <>
      <PageSEO title={`${vendor.name} — Vendor Hub`} description="DAPEM vendor dashboard." />
      <PageHeader eyebrow="Vendor Hub" title="Vendor Dashboard" subtitle="Manage orders, inventory and grow your DAPEM business in real-time." />

      <section className="max-w-7xl mx-auto px-4 py-8">
        {/* Vendor selector */}
        <div className="bg-white rounded-3xl p-5 ring-1 ring-stone-200 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl grid place-items-center text-3xl bg-orange-100">{vendor.logoEmoji}</div>
            <div>
              <div className="font-black text-stone-900">{vendor.name}</div>
              <div className="text-xs text-stone-500">{vendor.cuisine} · ⭐ {vendor.rating.toFixed(1)}</div>
            </div>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-stone-500 mr-1">Switch vendor:</span>
            {vendors.map(v => (
              <button
                key={v.id}
                onClick={() => setActiveVendor(v.id)}
                className={'px-3 py-1.5 text-xs font-bold rounded-full ' +
                  (activeVendorId === v.id ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-700 hover:bg-orange-200')}
              >
                {v.logoEmoji} {v.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 bg-white rounded-2xl p-2 ring-1 ring-stone-200 flex flex-wrap gap-1">
          {tabs.map(t => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className={'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ' +
                (tab === t.k ? 'bg-orange-600 text-white shadow' : 'text-stone-700 hover:bg-orange-50')}
            >
              <span>{t.icon}</span>{t.l}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="mt-5 grid lg:grid-cols-4 gap-4">
            <StatCard icon="💸" label="Today's revenue" value={formatNGN(revenueToday)} sub={`${orderCount} orders`} color="from-orange-500 to-amber-500" />
            <StatCard icon="📦" label="This week" value={formatNGN(revenueWeek)} sub={`${orderCount} orders`} color="from-rose-500 to-pink-500" />
            <StatCard icon="🧮" label="Average order" value={formatNGN(avgOrderValue)} sub="this week" color="from-sky-500 to-indigo-500" />
            <StatCard icon="🥘" label="Menu items" value={String(vendor.products.length)} sub={`${lowStock.length} low, ${outOfStock.length} out`} color="from-emerald-500 to-teal-500" />

            {(lowStock.length > 0 || outOfStock.length > 0) && (
              <div className="lg:col-span-4 bg-amber-50 ring-1 ring-amber-200 rounded-3xl p-5 flex flex-wrap items-center gap-3">
                <span className="h-10 w-10 rounded-2xl bg-amber-100 text-amber-700 grid place-items-center text-xl">⚠️</span>
                <div>
                  <div className="font-black text-amber-900">Inventory alert</div>
                  <div className="text-xs text-amber-800">{lowStock.length} items running low · {outOfStock.length} items currently out of stock</div>
                </div>
                <button onClick={() => setTab('products')} className="ml-auto inline-flex items-center gap-1 bg-amber-600 text-white text-xs font-bold px-4 py-2 rounded-full">Go to products →</button>
              </div>
            )}

            <div className="lg:col-span-3 bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <div className="text-xs font-bold uppercase tracking-widest text-stone-500">Weekly performance</div>
              <div className="font-black text-xl text-stone-900 mt-1">Revenue — 7 days</div>
              <div className="flex items-end gap-2 h-48 mt-6">
                {last7.map(d => (
                  <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full rounded-t-xl bg-gradient-to-t from-orange-200 to-orange-600" style={{ height: `${(d.revenue / maxRev) * 100}%`, minHeight: d.revenue > 0 ? '8px' : '4px' }} />
                    <div className="text-[10px] text-stone-500 font-bold">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <div className="text-xs font-bold uppercase tracking-widest text-stone-500">Most ordered</div>
              <div className="font-black text-lg text-stone-900 mt-1">Top items</div>
              <ul className="mt-4 space-y-3">
                {mostOrdered.length === 0 ? (
                  <li className="text-xs text-stone-500">No orders yet.</li>
                ) : mostOrdered.map(({ product, qty }) => (
                  <li key={product.id} className="flex items-center gap-2">
                    <span className="h-9 w-9 rounded-xl bg-orange-50 grid place-items-center text-lg">{product.emoji}</span>
                    <div className="flex-1 text-xs">
                      <div className="font-bold text-stone-900">{product.name}</div>
                      <div className="text-stone-500">{qty} sold</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div className="mt-5 bg-white rounded-3xl p-6 ring-1 ring-stone-200">
            <h3 className="font-black text-stone-900 mb-4">Incoming orders</h3>
            {vendorOrders.length === 0 ? (
              <div className="py-16 text-center">
                <div className="text-5xl mb-2">📭</div>
                <div className="font-bold text-stone-900">No orders yet.</div>
                <p className="text-sm text-stone-500">Place a test order on the public menu to see it appear here.</p>
                <Link to="/menu" className="mt-4 inline-flex items-center gap-1 bg-orange-600 text-white font-bold px-5 py-2.5 rounded-2xl text-sm">Open menu →</Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {vendorOrders.map(o => (
                  <div key={o.id} className="rounded-2xl ring-1 ring-stone-200 p-5 bg-white">
                    <div className="flex items-center justify-between">
                      <div className="font-mono text-xs font-bold text-orange-700">{o.trackingCode}</div>
                      <span className="text-[10px] text-white font-bold px-2 py-1 rounded-full bg-orange-500">{o.status}</span>
                    </div>
                    <div className="text-xs text-stone-500 mt-1">{new Date(o.createdAt).toLocaleString()}</div>
                    <div className="mt-3 text-sm">
                      <div className="font-bold text-stone-900">{o.customer.name} · {o.customer.phone}</div>
                      <div className="text-stone-500 text-xs">{o.customer.mode}: {o.customer.address || 'pickup'}</div>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {o.items.map(i => (
                        <li key={i.productId} className="flex items-center justify-between text-sm">
                          <span>{i.product.emoji} {i.product.name} × {i.qty}</span>
                          <span className="font-bold text-orange-700">{formatNGN(i.product.price * i.qty)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="font-black text-stone-900 text-sm">Total: {formatNGN(o.items.reduce((a, i) => a + i.product.price * i.qty, 0))}</span>
                      {STATUS_FLOW.includes(o.status) && o.status !== 'Completed' ? (
                        <button
                          onClick={() => advanceOrder(o.id, o.status)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow">
                          Mark as {STATUS_FLOW[STATUS_FLOW.indexOf(o.status) + 1] || 'Next'} →
                        </button>
                      ) : (
                        <span className="text-xs text-emerald-600 font-bold">✓ Fulfilled</span>
                      )}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {STATUS_FLOW.map(s => (
                        <button
                          key={s}
                          onClick={() => updateOrderStatus(o.id, s)}
                          className={'text-[10px] font-bold px-2.5 py-1.5 rounded-full transition ' +
                            (o.status === s ? 'bg-orange-600 text-white' : 'bg-stone-100 text-stone-600 hover:bg-orange-100')}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="mt-5 grid lg:grid-cols-[420px_1fr] gap-5 items-start">
            <form onSubmit={saveProduct} className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-black text-stone-900">Menu & Inventory</h3>
                  <p className="text-sm text-stone-600 mt-1">
                    {editingProductId ? 'Edit product details and publish instantly.' : 'Add a product using the default storefront template.'}
                  </p>
                </div>
                {editingProductId && (
                  <button type="button" onClick={resetProductForm} className="text-xs font-bold text-stone-500 hover:text-orange-600">
                    New item
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl bg-orange-50 ring-1 ring-orange-100 p-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">Product image</label>
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 rounded-2xl bg-white ring-1 ring-orange-200 overflow-hidden grid place-items-center text-4xl shrink-0">
                      {productForm.imageUrl ? (
                        <img src={productForm.imageUrl} alt="Product preview" className="h-full w-full object-cover" />
                      ) : (
                        productForm.emoji
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProductImage}
                        className="block w-full text-xs file:mr-3 file:rounded-full file:border-0 file:bg-orange-600 file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-orange-700"
                      />
                      <input
                        value={productForm.emoji}
                        onChange={e => setProductForm(form => ({ ...form, emoji: e.target.value }))}
                        placeholder="Emoji fallback"
                        className="w-full px-3 py-2 bg-white rounded-xl outline-none ring-1 ring-orange-200 focus:ring-orange-500 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <Field label="Product name" value={productForm.name} onChange={value => setProductForm(form => ({ ...form, name: value }))} placeholder="e.g. Smoky Jollof Rice" />

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Price" type="number" value={productForm.price} onChange={value => setProductForm(form => ({ ...form, price: value }))} placeholder="1200" />
                  <Field label="Stock amount" type="number" value={productForm.stock} onChange={value => setProductForm(form => ({ ...form, stock: value }))} placeholder="50" />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Category</label>
                  <select
                    value={productForm.category}
                    onChange={e => setProductForm(form => ({ ...form, category: e.target.value as Product['category'] }))}
                    className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm font-semibold"
                  >
                    <option value="Food">Food</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Drinks">Drinks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Product description</label>
                  <textarea
                    value={productForm.description}
                    onChange={e => setProductForm(form => ({ ...form, description: e.target.value }))}
                    rows={4}
                    placeholder="Describe ingredients, portion size, or prep details."
                    className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm resize-none"
                  />
                </div>

                <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition">
                  {editingProductId ? 'Save product changes' : 'Add product to storefront'}
                </button>
              </div>
            </form>

            <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-black text-stone-900">Current products</h3>
                  <p className="text-sm text-stone-600">Remove items or load them into the template for editing.</p>
                </div>
                <span className="text-xs text-stone-500">{vendor.products.length} items</span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {vendor.products.map(p => (
                  <div key={p.id} className="rounded-2xl ring-1 ring-stone-200 p-4 bg-white">
                    <div className="flex items-start gap-3">
                      <div className="h-16 w-16 rounded-2xl bg-orange-50 overflow-hidden grid place-items-center text-3xl shrink-0">
                        {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" /> : p.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-stone-900">{p.name}</div>
                        <div className="text-xs text-stone-500 line-clamp-2">{p.description}</div>
                        <div className="text-xs mt-1">{p.category} · {formatNGN(p.price)}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className={'text-[10px] font-bold px-2 py-1 rounded-full ' +
                        (p.stock === 0 ? 'bg-rose-100 text-rose-700' : p.stock <= 10 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700')}>
                        {p.stock === 0 ? 'Out of stock' : `${p.stock} in stock`}
                      </span>
                      <button type="button" onClick={() => startEditingProduct(p)} className="ml-auto text-xs font-bold text-orange-600 hover:underline">
                        Edit
                      </button>
                      <button type="button" onClick={() => deleteProduct(vendor.id, p.id)} className="text-xs font-bold text-rose-600 hover:underline">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab === 'analytics' && (
          <div className="mt-5 space-y-5">
            <div className="grid md:grid-cols-3 gap-4">
              <StatCard icon="💰" label="Revenue today" value={formatNGN(revenueToday)} color="from-orange-500 to-amber-500" />
              <StatCard icon="📊" label="Revenue this week" value={formatNGN(revenueWeek)} color="from-rose-500 to-pink-500" />
              <StatCard icon="🛒" label="Total orders" value={String(orderCount)} color="from-sky-500 to-indigo-500" />
            </div>

            <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <div className="text-xs font-bold uppercase tracking-widest text-stone-500">Daily Revenue</div>
              <div className="font-black text-xl text-stone-900 mb-4">Last 7 days</div>
              <div className="flex items-end gap-3 h-56">
                {last7.map(d => (
                  <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-xs font-bold text-orange-700">{d.revenue > 0 ? formatNGN(d.revenue) : ''}</div>
                    <div className="w-full flex-1 rounded-t-2xl bg-gradient-to-t from-orange-200 to-orange-600" style={{ minHeight: d.revenue > 0 ? '8px' : '4px', height: d.revenue === 0 ? undefined : undefined }} />
                    <div className="text-xs text-stone-500">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
              <div className="text-xs font-bold uppercase tracking-widest text-stone-500">Most ordered products</div>
              <div className="font-black text-xl text-stone-900 mb-4">Top performers</div>
              {mostOrdered.length === 0 ? (
                <p className="text-sm text-stone-500">Place some orders to populate analytics.</p>
              ) : (
                <ul className="space-y-3">
                  {mostOrdered.map(({ product, qty }) => (
                    <li key={product.id} className="flex items-center gap-3">
                      <span className="h-12 w-12 rounded-2xl bg-orange-50 grid place-items-center text-2xl">{product.emoji}</span>
                      <div className="flex-1">
                        <div className="font-bold text-stone-900">{product.name}</div>
                        <div className="text-xs text-stone-500">{product.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-black text-orange-600">{qty} units</div>
                        <div className="text-xs text-stone-500">{formatNGN(qty * product.price)} revenue</div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

const Field: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <div>
    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">{label}</label>
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
    />
  </div>
);

const StatCard: React.FC<{ icon: string; label: string; value: string; sub?: string; color: string }> = ({ icon, label, value, sub, color }) => (
  <div className={'rounded-3xl p-5 text-white relative overflow-hidden ring-1 ring-black/5 bg-gradient-to-br ' + color}>
    <div className="flex items-center justify-between">
      <div className="text-3xl">{icon}</div>
      <div className="text-right">
        <div className="text-xs uppercase tracking-widest opacity-90 font-bold">{label}</div>
        <div className="text-3xl font-black mt-1">{value}</div>
        {sub && <div className="text-xs opacity-90 mt-1">{sub}</div>}
      </div>
    </div>
    <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-white/10" />
  </div>
);

export default Dashboard;
