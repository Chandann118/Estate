import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { agent } from '@/lib/data';
const ic = { size: 16, strokeWidth: 1.75 };
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div><p className="font-semibold">Himalaya Estates Nepal</p>
          <p className="mt-2 max-w-xs text-sm text-slate-600">Verified land, homes, apartments and commercial property across Nepal.</p></div>
        <ul className="grid gap-2 text-sm text-slate-600">
          {[['Listings','/listings'],['Buy','/buy'],['Sell','/sell'],['About','/about'],['Contact','/contact']].map(([l,h]) => <li key={h}><Link href={h} className="hover:text-ink">{l}</Link></li>)}
        </ul>
        <ul className="grid gap-2 text-sm text-slate-600">
          <li className="flex items-center gap-2"><Phone {...ic} />{agent.phone}</li>
          <li className="flex items-center gap-2"><Mail {...ic} />{agent.email}</li>
          <li className="flex items-center gap-2"><MapPin {...ic} />{agent.address}</li>
          <li className="mt-2 flex gap-3">
            <a href="#" aria-label="Instagram"><Instagram {...ic} /></a><a href="#" aria-label="Facebook"><Facebook {...ic} /></a><a href="#" aria-label="LinkedIn"><Linkedin {...ic} /></a>
          </li>
        </ul>
      </div>
      <p className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">© 2026 Himalaya Estates Nepal. Demo site with sample listings.</p>
    </footer>
  );
}
