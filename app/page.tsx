import Link from 'next/link';
import { ShieldCheck, Compass, Scale, MapPinned, Star } from 'lucide-react';
import HeroSearch from '@/components/HeroSearch';
import PropertyCard from '@/components/PropertyCard';
import { properties, testimonials } from '@/lib/data';
const ic = { size: 20, strokeWidth: 1.75 };
const why = [[ShieldCheck,'Verified listings','Every listing is checked in person before it goes live.'],[Compass,'Expert guidance','One agent walks you through each step.'],
  [Scale,'Transparent deals','Fees, documents and terms are explained before you commit.'],[MapPinned,'Nepal market knowledge','Local pricing based on recent sales and neighbourhood demand.']] as const;
export default function Home() {
  return (<>
    <section className="wrap pt-12"><div className="surface p-8 md:p-12">
      <h1 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">Find your place in Nepal</h1>
      <p className="mt-3 max-w-xl text-slate-600">Explore verified homes, apartments, land and commercial property in Kathmandu, Lalitpur, Pokhara and beyond.</p>
      <div className="mt-8"><HeroSearch /></div></div></section>
    <section className="section"><div className="mb-6 flex items-end justify-between"><h2 className="h2">Featured properties</h2><Link href="/listings" className="text-sm underline">View all listings</Link></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{properties.filter((p) => p.featured).slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}</div></section>
    <section className="section"><h2 className="h2 mb-6">Why choose us</h2>
      <ul className="surface grid divide-y divide-slate-200 p-0 md:grid-cols-4 md:divide-x md:divide-y-0">
        {why.map(([I, t, d]) => <li key={t} className="p-6"><I {...ic} /><h3 className="mt-3 font-medium">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></li>)}</ul></section>
    <section className="section"><dl className="grid divide-y divide-white/15 rounded-2xl bg-ink text-white md:grid-cols-3 md:divide-x md:divide-y-0">
      {[['500+','Properties sold'],['10+','Years of experience'],['300+','Clients served']].map(([n, l]) => <div key={l} className="p-6"><dt className="text-sm text-slate-300">{l}</dt><dd className="mt-1 text-3xl font-semibold">{n}</dd></div>)}</dl></section>
    <section className="section"><h2 className="h2 mb-6">What clients say</h2>
      <ul className="surface grid divide-y divide-slate-200 p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
        {testimonials.slice(0, 3).map((t) => <li key={t.id} className="p-6">
          <p className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} strokeWidth={1.75} className={i < t.rating ? 'fill-ink' : ''} />)}</p>
          <p className="mt-3 text-sm">{t.quote}</p><p className="mt-4 text-sm font-medium">{t.name}</p><p className="mt-0.5 text-sm text-slate-500">{t.role}</p></li>)}</ul></section>
    <section className="section"><div className="rounded-2xl bg-ink p-8 text-white md:p-12">
      <h2 className="text-2xl font-semibold">Ready to buy or sell in Nepal?</h2><p className="mt-2 text-slate-300">Tell Aarav what you need and get a reply within one business day.</p>
      <div className="mt-6 flex flex-wrap gap-3"><Link href="/buy" className="inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-200 ease-out hover:bg-slate-200">Start buying</Link>
        <Link href="/sell" className="inline-flex rounded-lg border border-white/40 px-4 py-2.5 text-sm font-medium transition-colors duration-200 ease-out hover:bg-white/10">List a property</Link></div></div></section>
  </>);
}
