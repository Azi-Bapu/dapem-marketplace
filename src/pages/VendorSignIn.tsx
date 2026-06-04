import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { PageHeader } from '../components/Layout';
import { PageSEO } from '../components/Cards';

export const VendorSignIn: React.FC = () => {
  const { vendors, setActiveVendor, notify } = useApp();
  const navigate = useNavigate();
  const [vendorId, setVendorId] = useState(vendors[0]?.id || '');
  const [email, setEmail] = useState('vendor@dapem.test');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!vendorId || !email || !password) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setActiveVendor(vendorId);
    notify('Vendor signed in', 'Welcome back. Your dashboard is ready.');
    setLoading(false);
    navigate('/dashboard');
  };

  const selectedVendor = vendors.find(vendor => vendor.id === vendorId) || vendors[0];

  return (
    <>
      <PageSEO title="Vendor Sign In" description="Secure DAPEM vendor sign in." />
      <PageHeader
        eyebrow="Vendor Access"
        title="Sign in to your storefront"
        subtitle="Access orders, inventory, analytics, and real-time customer updates."
      />

      <section className="max-w-5xl mx-auto px-4 py-10 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Select vendor storefront</label>
            <select
              value={vendorId}
              onChange={event => setVendorId(event.target.value)}
              className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm font-semibold"
            >
              {vendors.map(vendor => (
                <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Email address</label>
            <input
              type="email"
              value={email}
              onChange={event => setEmail(event.target.value)}
              className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
              placeholder="vendor@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              className="w-full px-4 py-3 bg-orange-50 focus:bg-white rounded-2xl outline-none ring-2 ring-orange-200 focus:ring-orange-500 text-sm"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !vendorId || !email || !password}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition disabled:bg-stone-300 disabled:shadow-none"
          >
            {loading ? 'Signing in...' : 'Sign in to Vendor Hub'}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-stone-500">Demo uses local secure vendor selection.</span>
            <Link to="/onboarding" className="font-bold text-orange-600 hover:underline">Create a storefront</Link>
          </div>
        </form>

        <aside className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 shadow-sm">
          <div className="h-16 w-16 rounded-3xl bg-orange-100 grid place-items-center text-4xl">{selectedVendor?.logoEmoji}</div>
          <h3 className="mt-4 text-2xl font-black text-stone-900">{selectedVendor?.name}</h3>
          <p className="mt-2 text-sm text-stone-600">{selectedVendor?.tagline}</p>

          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-orange-50 p-3">
              <div className="text-xl font-black text-orange-600">{selectedVendor?.products.length || 0}</div>
              <div className="text-[10px] font-bold uppercase text-stone-500">products</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-3">
              <div className="text-xl font-black text-emerald-700">{selectedVendor?.open ? 'Open' : 'Closed'}</div>
              <div className="text-[10px] font-bold uppercase text-stone-500">status</div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
            Vendor accounts protect storefront controls, inventory changes, order status updates, and sales analytics.
          </div>
        </aside>
      </section>
    </>
  );
};

export default VendorSignIn;