import React from 'react';
import { Link } from 'react-router-dom';
import { PageSEO } from '../components/Cards';

export const About: React.FC = () => (
  <>
    <PageSEO title="About" description="About DAPEM — a multi-vendor campus food marketplace." />
    <section className="max-w-5xl mx-auto px-4 py-12 flex flex-col items-center text-center">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-black text-stone-900" style={{ fontFamily: 'Georgia, serif' }}>
          Built for students and vendors.
        </h2>
        <p className="mt-4 text-stone-600 leading-relaxed">
          DAPEM is a multi-vendor food marketplace designed primarily for university campuses and local communities. We connect independent food vendors directly with customers through a centralized marketplace while letting each vendor run their own digital storefront.
        </p>
        <p className="mt-4 text-stone-600 leading-relaxed">
          No forced accounts, no long forms — just fast discovery, quick ordering, and real-time tracking.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link to="/vendors" className="bg-orange-600 text-white font-bold px-5 py-3 rounded-2xl shadow">Order Food</Link>
          <Link to="/onboarding" className="ring-2 ring-orange-500 text-orange-600 font-bold px-5 py-3 rounded-2xl hover:bg-orange-500 hover:text-white">Become a vendor</Link>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {[
          { icon: '⚡', title: 'Fast ordering', text: 'Pick, add, checkout — all in under 60 seconds.' },
          { icon: '🛰️', title: 'Live tracking', text: 'Real-time progress updates. No refresh needed.' },
          { icon: '🏪', title: 'Your storefront', text: 'Dedicated vendor pages. Easy onboarding.' },
          { icon: '🔐', title: 'Guest checkout', text: 'No accounts required. Tracking codes only.' },
        ].map(f => (
          <div key={f.title} className="bg-white rounded-3xl p-5 ring-1 ring-stone-200">
            <div className="text-3xl">{f.icon}</div>
            <div className="font-bold text-stone-900 mt-2">{f.title}</div>
            <p className="text-xs text-stone-500 mt-1">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default About;
