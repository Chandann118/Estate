import Link from 'next/link';
import type { Metadata } from 'next';
import { agent, testimonials } from '@/lib/data';
export const metadata: Metadata = { title: 'About', description: 'Meet Aarav Sharma, a Nepal property advisor with ten years of local experience.' };
export default function About() {
  return (<div className="wrap py-10"><section className="surface grid gap-8 md:grid-cols-[240px_1fr]">
    <img src={agent.photo} alt={agent.name} className="aspect-square w-full rounded-lg object-cover" />
    <div><h1 className="text-3xl font-semibold tracking-tight">{agent.name}</h1>    <p className="mt-1 text-sm text-slate-500">Nepal property advisor, 10+ years of experience</p>
    <p className="mt-4 text-slate-600">Aarav has helped more than 300 clients buy, sell and invest across Nepal's major cities. He works with a focused number of clients so each inquiry receives personal attention.</p>
    <ul className="mt-4 grid gap-1 text-sm text-slate-600"><li>Residential and commercial property specialist</li><li>Land and ownership-document guidance</li><li>Trusted local network across Kathmandu Valley and beyond</li></ul></div></section>
    <section className="mt-16"><h2 className="h2 mb-6">Services and values</h2>
      <ul className="surface grid divide-y divide-slate-200 p-0 md:grid-cols-4 md:divide-x md:divide-y-0">
        {[['Buying','Search, viewings, negotiation.'],['Selling','Valuation, marketing, closing.'],['Renting','Tenant screening and lease setup.'],['Investing','Land and commercial analysis.']].map(([t, d]) => <li key={t} className="p-6"><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></li>)}</ul>
      <p className="mt-6 max-w-2xl text-slate-600">Our mission is simple: give every client the same information the agent has, and put it in writing.</p></section>
    <section className="mt-16"><h2 className="h2 mb-6">Client feedback</h2>
      <ul className="surface divide-y divide-slate-200 p-0">{testimonials.map((t) => <li key={t.id} className="p-6"><p className="text-sm">{t.quote}</p><p className="mt-2 text-sm text-slate-500">{t.name}, {t.role}</p></li>)}</ul></section>
    <Link href="/contact" className="btn mt-8 w-fit">Contact Maya</Link></div>);
}
