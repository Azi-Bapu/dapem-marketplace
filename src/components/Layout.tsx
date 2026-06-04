import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useApp, formatNGN } from '../context';

export const Logo: React.FC = () => (
  <Link to="/" className="flex items-center gap-2 select-none">
    <span className="flex h-10 w-10 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white grid place-items-center shadow-md ring-2 ring-orange-500/20">
      <span className="font-black text-xl">D</span>
    </span>
    <div className="leading-tight">
      <div className="text-xl font-black tracking-tight text-orange-600" style={{ fontFamily: 'Georgia, serif' }}>
        DAPEM
      </div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
        Campus Food Marketplace
      </div>
    </div>
  </Link>
);

const baseNavItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
];

const customerNavItems = [
  { to: '/vendors', label: 'Vendors' },
  { to: '/track-order', label: 'Track' },
];

const vendorNavItems = [
  { to: '/vendor-sign-in', label: 'Vendor Sign In' },
];

export const Navbar: React.FC = () => {
  const { cartCount } = useApp();
  const location = useLocation();
  const isVendorArea =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/onboarding') ||
    location.pathname.startsWith('/vendor-sign-in') ||
    location.pathname === '/vendor' ||
    location.pathname.startsWith('/my-account') ||
    location.pathname.startsWith('/reserve');
  const navItems = [
    ...baseNavItems,
    ...(isVendorArea ? vendorNavItems : customerNavItems),
  ];
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <div className="flex-1 flex items-center">
          <Logo />
        </div>
        <nav className="hidden lg:flex items-center justify-center gap-1">
          {navItems.map(item => {
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={
                'px-3 py-2 text-sm font-medium rounded-full transition-colors ' +
                (active ? 'text-orange-600 bg-orange-50' : 'text-stone-700 hover:text-orange-600 hover:bg-orange-50')
              }
            >
                {item.label}
            </NavLink>
            );
          })}
        </nav>
        <div className="flex-1 flex items-center justify-end gap-2">
          {!isVendorArea && (
            <>
              <Link
                to="/cart" className="relative flex items-center gap-2 rounded-full border-2 border-orange-500 bg-white text-orange-600 hover:bg-orange-500 hover:text-white transition px-3 py-2 text-sm font-semibold">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link
                to="/menu" className="hidden md:inline-flex items-center gap-1 rounded-full bg-orange-600 text-white px-4 py-2 text-sm font-semibold shadow-sm hover:bg-orange-700 transition">
                Order Now
              </Link>
            </>
          )}
        </div>
      </div>
      {/* Mobile nav strip */}
      <div className="lg:hidden border-t border-orange-500/10 bg-orange-50/60">
        <div className="max-w-7xl mx-auto px-2 py-2 flex gap-1 overflow-x-auto no-scrollbar">
          {navItems.map(item => {
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={
                  'shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ' +
                  (active ? 'text-orange-600 bg-white' : 'text-stone-700 hover:text-orange-600 hover:bg-white/60')
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 py-7 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="flex h-9 w-9 rounded-2xl bg-orange-500 text-white grid place-items-center font-black">D</span>
            <span className="text-xl font-black text-orange-500" style={{ fontFamily: 'Georgia, serif' }}>DAPEM</span>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">
            Multi-vendor food marketplace built for campus communities. Discover. Order. Track — all in one place.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">For Customers</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-orange-500">Browse Menu</Link></li>
            <li><Link to="/vendors" className="hover:text-orange-500">All Vendors</Link></li>
            <li><Link to="/track-order" className="hover:text-orange-500">Track an Order</Link></li>
            <li><Link to="/about" className="hover:text-orange-500">About DAPEM</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">For Vendors</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/dashboard" className="hover:text-orange-500">Vendor Hub</Link></li>
            <li><Link to="/onboarding" className="hover:text-orange-500">Become a Vendor</Link></li>
            <li><span className="text-stone-500">Inventory Management</span></li>
            <li><span className="text-stone-500">Real-time Orders</span></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3">Get the vibe</h4>
          <p className="text-sm text-stone-400 mb-3">
            Hot meals, fast delivery, happy campus. Built with love for students everywhere.
          </p>
          <div className="flex gap-2 text-xl">
            <span className="h-8 w-8 rounded-full bg-stone-800 grid place-items-center">📱</span>
            <span className="h-8 w-8 rounded-full bg-stone-800 grid place-items-center">📧</span>
            <span className="h-8 w-8 rounded-full bg-stone-800 grid place-items-center">💬</span>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 py-3 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} DAPEM. A campus food marketplace. All orders are real-time.
      </div>
    </footer>
  );
};

export const HeroButtons: React.FC<{ title?: string; subtitle?: string; cover?: string; children?: React.ReactNode }> = ({
  title = 'Campus food, delivered hot & fast.',
  subtitle = 'Browse vendors, build your order, and track it live — no account needed.',
  cover,
  children,
}) => (
  <section className="relative overflow-hidden">
    <div
      className="absolute inset-0"
      style={{
        background:
          cover ||
          'linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fed7aa 100%)',
      }}
    />
    <div className="relative max-w-7xl mx-auto px-4 py-14 md:py-20 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-orange-500 text-white text-xs font-bold tracking-wide uppercase px-4 py-1.5">
        🇳🇬 Authentic Campus Flavours
      </span>
      <h1 className="mt-6 text-4xl md:text-6xl font-black tracking-tight text-stone-900" style={{ fontFamily: 'Georgia, serif' }}>
        {title}
      </h1>
      <p className="mt-4 text-base md:text-lg text-stone-600 max-w-2xl mx-auto">
        {subtitle}
      </p>
      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        {children}
      </div>
    </div>
  </section>
);

export const PageHeader: React.FC<{ eyebrow?: string; title: string; subtitle?: string }> = ({ eyebrow, title, subtitle }) => (
  <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 border-b border-orange-200">
    <div className="max-w-7xl mx-auto px-4 py-10">
      {eyebrow && (
        <span className="inline-block rounded-full bg-orange-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
          {eyebrow}
        </span>
      )}
      <h1 className="mt-3 text-3xl md:text-5xl font-black text-stone-900" style={{ fontFamily: 'Georgia, serif' }}>
        {title}
      </h1>
      {subtitle && <p className="mt-2 text-stone-600 text-base md:text-lg max-w-2xl">{subtitle}</p>}
    </div>
  </section>
);

// small formatting helper
export const PriceBadge: React.FC<{ amount: number }> = ({ amount }) => (
  <span className="text-orange-600 font-bold">{formatNGN(amount)}</span>
);
