import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { PageHeader } from '../components/Layout';
import { PageSEO } from '../components/Cards';

export const Onboarding: React.FC = () => {
  const { setActiveVendor, notify } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [tagline, setTagline] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    notify('Welcome to DAPEM!', 'Your vendor profile was created. Demo — using an existing vendor.');
    setTimeout(() => {
      setActiveVendor('naja-kitchen');
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <>
      <PageSEO title="Become a Vendor" description="Join DAPEM and start selling on campus." />
      <PageHeader
        eyebrow="Join DAPEM"
        title="Become a DAPEM vendor"
        subtitle="Create your digital storefront in minutes and reach thousands of hungry students on campus."
      />

      <section className="max-w-5xl mx-auto px-4 py-10 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <form onSubmit={submit} className="bg-white rounded-3xl p-6 ring-1 ring-stone-200 space-y-5 shadow-sm">
          <div className="flex items-center gap-3">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={'h-8 w-8 rounded-full grid place-items-center text-xs font-black ' + (step >= s ? 'bg-orange-600 text-white' : 'bg-stone-200 text-stone-500')}>{s}</div>
                <span className={'text-xs font-bold ' + (step >= s ? 'text-orange-600' : 'text-stone-400')}>
                  {s === 1 ? 'Business' : s === 2 ? 'Contact' : 'Review'}
                </span>
                {s < 3 && <span className="h-px w-10 bg-stone-200" />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <>
              <Field label="Business name" value={name} onChange={setName} placeholder="e.g. Mama's Kitchen" />
              <Field label="Cuisine / Category" value={cuisine} onChange={setCuisine} placeholder="e.g. Nigerian, Snacks, Drinks" />
              <Field label="Short tagline" value={tagline} onChange={setTagline} placeholder="Hot, fresh, and fast." />
              <button type="button" onClick={() => setStep(2)} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-2xl">Continue →</button>
            </>
          )}
          {step === 2 && (
            <>
              <Field label="Email address" value={email} onChange={setEmail} type="email" placeholder="you@business.com" />
              <Field label="Phone number" value={phone} onChange={setPhone} placeholder="+234 801 234 5678" />
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="text-stone-600 font-bold px-4 py-3 rounded-2xl">← Back</button>
                <button type="button" onClick={() => setStep(3)} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-2xl">Continue →</button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <div className="bg-orange-50 ring-1 ring-orange-200 rounded-2xl p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-orange-700 mb-2">Preview</div>
                <div className="text-lg font-black text-stone-900">{name || 'Your business name'}</div>
                <div className="text-sm text-stone-600">{cuisine || 'Cuisine'} · {tagline || 'Your tagline'}</div>
                <div className="text-xs text-stone-500 mt-2">{email || 'email'} · {phone || 'phone'}</div>
              </div>
              <p className="text-xs text-stone-500">DAPEM will auto-generate your storefront at <code className="font-mono bg-stone-100 px-1 rounded">/vendor/your-id</code>. You can add products and set hours after signup.</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setStep(2)} className="text-stone-600 font-bold px-4 py-3 rounded-2xl">← Back</button>
                <button type="submit" disabled={submitted} className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-2xl shadow-lg shadow-orange-500/30">
                  {submitted ? 'Setting up your store...' : 'Create my storefront →'}
                </button>
              </div>
            </>
          )}
        </form>

        <aside className="space-y-4">
          <div className="bg-white rounded-3xl p-6 ring-1 ring-stone-200">
            <h3 className="font-black text-stone-900 mb-3">What you get</h3>
            <ul className="space-y-3 text-sm">
              {[
                ['🏪', 'Your own digital storefront'],
                ['🛒', 'Real-time order management'],
                ['📊', 'Sales analytics & insights'],
                ['📱', 'Live inventory controls'],
                ['💳', 'No setup — start same day'],
              ].map(([i, l]) => (
                <li key={l} className="flex gap-3"><span className="h-7 w-7 rounded-xl bg-orange-50 grid place-items-center text-sm shrink-0">{i}</span><span className="text-stone-700">{l}</span></li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="text-2xl font-black">⚡ Fast-track</div>
            <p className="text-sm text-orange-50 mt-2">Most DAPEM vendors are live and receiving orders within 15 minutes of sign-up.</p>
          </div>
        </aside>
      </section>
    </>
  );
};

const Field: React.FC<{ label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }> = ({ label, value, onChange, placeholder, type = 'text' }) => (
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

export default Onboarding;
