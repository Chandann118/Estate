import type { Metadata } from 'next';
import { BadgeDollarSign, Megaphone, FileCheck2 } from 'lucide-react';
import Steps from '@/components/Steps';
import InquiryForm from '@/components/InquiryForm';
export const metadata: Metadata = { title: 'Sell', description: 'Get a free valuation and a marketing plan for your property.' };
const ic = { size: 20, strokeWidth: 1.75 };
export default function Sell() {
  return (<div className="wrap py-10">
    <h1 className="text-3xl font-semibold tracking-tight">Sell for the right price</h1>
    <p className="mt-3 max-w-xl text-slate-600">Accurate local pricing, professional photos and a buyer network across Nepal.</p>
    <ul className="surface mt-8 grid divide-y divide-slate-200 p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
      {[[BadgeDollarSign,'Free valuation','A written price opinion based on recent local sales.'],[Megaphone,'Marketing','Photography, online listings and direct outreach to buyers.'],[FileCheck2,'Legal support','Contracts and disclosures reviewed before you sign.']].map(([I, t, d]: any) => <li key={t} className="p-6"><I {...ic} /><h2 className="mt-3 font-medium">{t}</h2><p className="mt-1 text-sm text-slate-600">{d}</p></li>)}</ul>
    <div className="mt-10 grid gap-10 lg:grid-cols-2"><div><h2 className="h2 mb-4">How we sell your property</h2>
      <Steps items={[['Valuation','Aarav visits and agrees a market-led price with you.'],['Preparation','Photos, description and viewing preparation.'],['Marketing','Your listing goes live and qualified buyers are invited to view.'],['Offer and closing','Compare offers, accept one and complete the document process.']]} /></div>
      <div className="surface h-fit"><h2 className="mb-4 text-lg font-semibold">List your property</h2>
        <InquiryForm submit="Request valuation" done="Details received. Maya will call you to arrange a valuation." fields={[{ name: 'name', label: 'Owner name' },{ name: 'phone', label: 'Phone', type: 'tel' },{ name: 'email', label: 'Email', type: 'email' },
          { name: 'type', label: 'Property type', type: 'select', options: ['Land', 'Home', 'Apartment', 'Commercial'] },{ name: 'location', label: 'Location' },{ name: 'price', label: 'Expected price (NPR)' },
          { name: 'desc', label: 'Description', type: 'textarea' },{ name: 'photos', label: 'Photos (demo only, not uploaded)', type: 'file', optional: true }]} /></div></div>
  </div>);
}
