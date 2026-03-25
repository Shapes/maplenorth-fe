'use client';

import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowRight, Palette, Type, Image, Sparkles, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const EXAMPLE_BRANDS = [
  {
    name: 'Solara',
    industry: 'Sustainable Energy',
    palette: ['#1B4332', '#52B788', '#F9C74F', '#F8F9FA'],
    tagline: 'Power that gives back.',
  },
  {
    name: 'Nomade',
    industry: 'Travel Tech',
    palette: ['#264653', '#2A9D8F', '#E9C46A', '#F4F1DE'],
    tagline: 'Explore without limits.',
  },
  {
    name: 'Floe',
    industry: 'Fintech',
    palette: ['#1D3557', '#457B9D', '#A8DADC', '#F1FAEE'],
    tagline: 'Money in motion.',
  },
];

const FAQS = [
  {
    q: 'What do I get in a brand package?',
    a: 'A complete identity: 8 name options (if needed), 3 color palettes, 4 logo variations, 4 brand illustrations, taglines, descriptions, and a brand story. All downloadable as a ZIP.',
  },
  {
    q: 'How long does it take?',
    a: 'The initial brief analysis and name/palette generation takes about 5 seconds. After you select your favorites, visual generation (logos + illustrations) takes about 30 seconds.',
  },
  {
    q: 'What AI models do you use?',
    a: 'Claude by Anthropic for strategic text (names, copy, color theory) and ProductAI for logo and illustration generation.',
  },
  {
    q: 'Is it free?',
    a: 'You get 3 free brand projects per month, with 5 regenerations per project. Paid plans with higher limits are coming soon.',
  },
  {
    q: 'Can I edit the results?',
    a: 'Yes — you can regenerate any section (names, palettes, logos, illustrations, or copy) individually, and the text sections are editable directly.',
  },
  {
    q: 'Who built this?',
    a: 'MapleNorth is built by Shape, a product studio from Slovenia. We build AI-powered creative tools.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left cursor-pointer"
      >
        <span className="font-medium text-sm">{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <p className="pb-4 text-sm text-muted leading-relaxed">{a}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Describe your brand.
              <br />
              <span className="text-accent">AI builds the identity.</span>
            </h1>
            <p className="mt-5 text-lg text-muted leading-relaxed max-w-lg">
              Fill out a simple brief and get a complete brand package in minutes — name ideas, color palette, logo, illustrations, tagline, and description.
            </p>
            <Link
              href="/create"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors"
            >
              Create your brand
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Hero visual — abstract brand cards */}
          <div className="relative hidden md:block">
            <div className="grid grid-cols-2 gap-3">
              {EXAMPLE_BRANDS.slice(0, 2).map((brand) => (
                <div
                  key={brand.name}
                  className="bg-white border border-border rounded-xl p-5 shadow-sm"
                >
                  <div className="flex gap-1.5 mb-3">
                    {brand.palette.map((c) => (
                      <div
                        key={c}
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <h3 className="font-bold text-sm">{brand.name}</h3>
                  <p className="text-xs text-muted mt-0.5">{brand.tagline}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 bg-white border border-border rounded-xl p-5 shadow-sm">
              <div className="flex gap-1.5 mb-3">
                {EXAMPLE_BRANDS[2].palette.map((c) => (
                  <div
                    key={c}
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <h3 className="font-bold text-sm">{EXAMPLE_BRANDS[2].name}</h3>
              <p className="text-xs text-muted mt-0.5">{EXAMPLE_BRANDS[2].tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Type, title: 'Describe', desc: 'Fill a quick brief about your business, audience, and vibe.' },
              { icon: Sparkles, title: 'Generate', desc: 'AI creates names, color palettes, and brand copy options.' },
              { icon: Palette, title: 'Refine', desc: 'Pick your favorites. AI generates logos and illustrations to match.' },
              { icon: Image, title: 'Download', desc: 'Export your complete brand kit as a ZIP — ready to use.' },
            ].map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <step.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                <div className="text-xs text-muted font-medium mb-1">Step {i + 1}</div>
                <h3 className="font-bold text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example brands */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold text-center mb-10">Example brand packages</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {EXAMPLE_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="bg-white border border-border rounded-xl overflow-hidden"
            >
              {/* Color bar */}
              <div className="flex h-3">
                {brand.palette.map((c) => (
                  <div key={c} className="flex-1" style={{ backgroundColor: c }} />
                ))}
              </div>
              <div className="p-6">
                <div className="text-xs text-muted font-medium uppercase tracking-wider mb-1">
                  {brand.industry}
                </div>
                <h3 className="text-xl font-bold">{brand.name}</h3>
                <p className="text-sm text-muted mt-1">{brand.tagline}</p>
                <div className="mt-4 flex gap-2">
                  {brand.palette.map((c) => (
                    <div key={c} className="flex items-center gap-1">
                      <div className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: c }} />
                      <span className="text-[10px] text-muted font-mono">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-y border-border">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-bold text-center mb-8">FAQ</h2>
          <div>
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
