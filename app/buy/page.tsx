import Link from 'next/link';
import type { Metadata } from 'next';
import Steps from '@/components/Steps';
import InquiryForm from '@/components/InquiryForm';
export const metadata: Metadata = { title: 'Buy', description: 'A four-step process for buying land, a home, an apartment or commercial property.' };
export default function Buy() {
  return (<div className="wrap grid gap-10 py-10 lg:grid-cols-2">
    <div><h1 className="text-3xl font-semibold tracking-tight">Buy with a clear plan</h1>
      <p className="mt-3 text-slate-600">Aarav finds properties that fit your budget, reviews ownership documents and negotiates on your side.</p>
      <h2 className="h2 mb-4 mt-10">Buyer’s guide</h2>
      <Steps items={[['Set your budget','Confirm financing and define the areas and property type you prefer.'],['Shortlist properties','Get matches from verified listings across Nepal.'],['Visit and compare','Inspect your top choices and review ownership, access and amenities.'],['Make an offer and close','Aarav negotiates and coordinates document checks through closing.']]} />
      <Link href="/listings" className="btn mt-6 w-fit">Browse listings</Link></div>
    <div className="surface h-fit"><h2 className="mb-4 text-lg font-semibold">Tell us what you’re looking for</h2>
      <InquiryForm submit="Send inquiry" done="Inquiry sent. Maya will reply within one business day." fields={[{ name: 'name', label: 'Name' },{ name: 'phone', label: 'Phone', type: 'tel' },{ name: 'email', label: 'Email', type: 'email' },
        { name: 'type', label: 'Property type', type: 'select', options: ['Land', 'Home', 'Apartment', 'Commercial'] },{ name: 'budget', label: 'Budget (NPR)' },{ name: 'message', label: 'Message', type: 'textarea', optional: true }]} /></div>
  </div>);
}
