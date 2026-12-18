'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Building2 } from 'lucide-react';
const links = [['Home','/'],['Listings','/listings'],['Buy','/buy'],['Sell','/sell'],['About','/about'],['Contact','/contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold"><Building2 size={20} strokeWidth={1.75} />Himalaya Estates</Link>
        <ul className="hidden items-center gap-6 text-sm md:flex">
          {links.map(([l, h]) => <li key={h}><Link href={h} className="text-slate-600 transition-colors duration-200 ease-out hover:text-ink">{l}</Link></li>)}
        </ul>
        <Link href="/contact" className="btn hidden md:inline-flex">Contact agent</Link>
        <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
        </button>
      </nav>
      {open && (
        <ul className="wrap flex flex-col gap-3 border-t border-slate-200 py-4 md:hidden">
          {links.map(([l, h]) => <li key={h}><Link href={h} onClick={() => setOpen(false)} className="block py-1 text-sm">{l}</Link></li>)}
          <li><Link href="/contact" onClick={() => setOpen(false)} className="btn w-full">Contact agent</Link></li>
        </ul>
      )}
    </header>
  );
}
