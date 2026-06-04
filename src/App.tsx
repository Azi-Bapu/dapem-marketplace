import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { NotificationPanel } from './components/Cards';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import VendorsPage from './pages/VendorsPage';
import VendorStorefront from './pages/VendorStorefront';
import CartPage from './pages/CartPage';
import TrackOrderPage from './pages/TrackOrderPage';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import About from './pages/About';
import VendorSignIn from './pages/VendorSignIn';

const NotFound: React.FC = () => (
  <section className="max-w-xl mx-auto px-4 py-24 text-center">
    <div className="text-7xl mb-4">🍽️</div>
    <h1 className="text-4xl font-black text-stone-900">Nothing here.</h1>
    <p className="mt-2 text-stone-600">The page you are looking for doesn't exist on DAPEM.</p>
    <a href="/" className="mt-6 inline-flex items-center gap-1 bg-orange-600 text-white font-bold px-6 py-3 rounded-2xl">← Back home</a>
  </section>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fff8f1] text-stone-900 antialiased">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/vendors" element={<VendorsPage />} />
          <Route path="/vendor/:id" element={<VendorStorefront />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<CartPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/track" element={<TrackOrderPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/vendor" element={<VendorSignIn />} />
          <Route path="/vendor-sign-in" element={<VendorSignIn />} />
          <Route path="/my-account" element={<Dashboard />} />
          <Route path="/reserve" element={<Dashboard />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <NotificationPanel />
    </div>
  );
};

export default App;
