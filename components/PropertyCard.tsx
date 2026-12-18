'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Heart, MapPin, BedDouble, Bath, Ruler } from 'lucide-react';
import type { Property } from '@/types';
import { money, statusLabel } from '@/lib/data';
const ic = { size: 16, strokeWidth: 1.75 };
const KEY = 'favorites';
// Outer card radius 16 px, padding 8 px, so the image radius is 8 px.
export default function PropertyCard({ p }: { p: Property }) {
  const [fav, setFav] = useState(false);
  useEffect(() => { try { setFav(JSON.parse(localStorage.getItem(KEY) || '[]').includes(p.id)); } catch {} }, [p.id]);
  const toggle = () => { try {
    const a: string[] = JSON.parse(localStorage.getItem(KEY) || '[]');
    const n = a.includes(p.id) ? a.filter((x) => x !== p.id) : [...a, p.id];
    localStorage.setItem(KEY, JSON.stringify(n)); setFav(n.includes(p.id));
  } catch {} };
  const href = `/listings/${p.slug}`;
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-2 transition-shadow duration-200 ease-out hover:shadow-md">
      <div className="relative">
        <Link href={href}><img src={p.images[0]} alt={p.title} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" /></Link>
        <span className="absolute left-2 top-2 rounded-md bg-white px-2 py-1 text-xs font-medium">{statusLabel[p.status]}</span>
        <button onClick={toggle} aria-pressed={fav} aria-label={fav ? 'Remove from saved' : 'Save property'}
          className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-md bg-white transition-colors duration-200 ease-out hover:bg-slate-100">
          <Heart {...ic} className={fav ? 'fill-ink' : ''} />
        </button>
      </div>
      <div className="px-2 pb-2 pt-3">
        <p className="text-lg font-semibold">{money(p)}</p>
        <h3 className="mt-0.5 text-sm"><Link href={href} className="hover:underline">{p.title}</Link></h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin {...ic} />{p.location.city}, {p.location.state}</p>
        <ul className="mt-3 flex gap-4 border-t border-slate-200 pt-3 text-sm text-slate-600">
          {p.bedrooms > 0 && <li className="flex items-center gap-1.5"><BedDouble {...ic} />{p.bedrooms}</li>}
          {p.bathrooms > 0 && <li className="flex items-center gap-1.5"><Bath {...ic} />{p.bathrooms}</li>}
          <li className="flex items-center gap-1.5"><Ruler {...ic} />{p.area.toLocaleString()} sqft</li>
        </ul>
      </div>
    </article>
  );
}
