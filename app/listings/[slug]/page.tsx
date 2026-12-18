import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BedDouble, Bath, Ruler, Home, CalendarDays, Check, MapPin, Phone, MessageCircle } from 'lucide-react';
import Gallery from '@/components/Gallery';
import InquiryForm from '@/components/InquiryForm';
import PropertyCard from '@/components/PropertyCard';
import { properties, bySlug, money, statusLabel, agent, mapSrc } from '@/lib/data';
const ic = { size: 18, strokeWidth: 1.75 };
export const generateStaticParams = () => properties.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = bySlug(params.slug); if (!p) return {};
  return { title: p.title, description: p.description.slice(0, 150), openGraph: { title: p.title, description: p.description.slice(0, 150), images: [p.images[0]] } };
}
export default function Detail({ params }: { params: { slug: string } }) {
  const p = bySlug(params.slug); if (!p) notFound();
  const similar = properties.filter((x) => x.type === p.type && x.id !== p.id).concat(properties.filter((x) => x.type !== p.type && x.id !== p.id)).slice(0, 3);
  const facts = [[Home, 'Type', p.type], [BedDouble, 'Bedrooms', p.bedrooms || '–'], [Bath, 'Bathrooms', p.bathrooms || '–'], [Ruler, 'Area', `${p.area.toLocaleString()} sqft`], [CalendarDays, 'Year built', p.year || '–']] as const;
  const ld = { '@context': 'https://schema.org', '@type': 'RealEstateListing', name: p.title, description: p.description, image: p.images,
    datePosted: p.createdAt, offers: { '@type': 'Offer', price: p.price, priceCurrency: p.currency },
    address: { '@type': 'PostalAddress', streetAddress: p.location.address, addressLocality: p.location.city, addressRegion: p.location.state } };
  return (
    <div className="wrap py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/listings" className="hover:underline">Listings</Link> / <span className="text-ink">{p.title}</span></nav>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-6">
          <Gallery images={p.images} title={p.title} />
          <section className="surface">
            <div className="flex flex-wrap items-start justify-between gap-2"><div><h1 className="text-2xl font-semibold">{p.title}</h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin size={16} strokeWidth={1.75} />{p.location.address}, {p.location.city}, {p.location.state}</p></div>
              <div className="text-right"><p className="text-2xl font-semibold">{money(p)}</p><p className="mt-0.5 text-sm text-slate-500">{statusLabel[p.status]}</p></div></div>
            <dl className="mt-6 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-5">
              {facts.map(([I, l, v]) => <div key={l}><dt className="flex items-center gap-1.5 text-sm text-slate-500"><I size={16} strokeWidth={1.75} />{l}</dt><dd className="mt-1 font-medium capitalize">{v}</dd></div>)}</dl>
            <div className="mt-6 border-t border-slate-200 pt-6"><h2 className="font-semibold">Description</h2><p className="mt-2 text-sm text-slate-600">{p.description}</p></div>
            <div className="mt-6 border-t border-slate-200 pt-6"><h2 className="font-semibold">Amenities</h2>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">{p.amenities.map((a) => <li key={a} className="flex items-center gap-2"><Check {...ic} />{a}</li>)}</ul></div>
            <div className="mt-6 border-t border-slate-200 pt-6"><h2 className="font-semibold">Location</h2>
              <iframe title={`Map of ${p.title}`} src={mapSrc(p.lat, p.lng)} loading="lazy" className="mt-3 h-64 w-full rounded-lg border border-slate-200" /></div>
          </section>
        </div>
        <aside className="surface h-fit lg:sticky lg:top-24">
          <div className="flex items-center gap-3"><img src={agent.photo} alt={agent.name} className="h-12 w-12 rounded-full object-cover" />
            <div><p className="font-medium">{agent.name}</p><p className="mt-0.5 text-sm text-slate-500">{agent.phone}</p></div></div>
          <div className="mt-4 grid grid-cols-2 gap-2"><a className="btn-ghost" href={`tel:${agent.phone}`}><Phone size={16} strokeWidth={1.75} />Call</a>
            <a className="btn-ghost" href={`https://wa.me/${agent.whatsapp}`}><MessageCircle size={16} strokeWidth={1.75} />WhatsApp</a></div>
          <h2 className="mt-6 border-t border-slate-200 pt-6 font-semibold">Request a visit</h2>
          <div className="mt-3"><InquiryForm submit="Request visit" done="Visit request sent. Aarav will confirm by email." fields={[{ name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'phone', label: 'Phone', type: 'tel' }]} /></div>
        </aside>
      </div>
      <h2 className="h2 mb-6 mt-16">Similar properties</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{similar.map((s) => <PropertyCard key={s.id} p={s} />)}</div>
    </div>);
}
