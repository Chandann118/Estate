'use client';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import type { FormEvent } from 'react';
export default function HeroSearch() {
  const router = useRouter();
  function go(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget); const u = new URLSearchParams();
    for (const k of ['q', 'type', 'max']) { const v = String(f.get(k) || ''); if (v) u.set(k, v); }
    router.push('/listings?' + u.toString());
  }
  return (
    <form onSubmit={go} className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_auto]">
      <label className="grid gap-1 text-sm font-medium">Location
        <input name="q" className="input font-normal" placeholder="City or area" /></label>
      <label className="grid gap-1 text-sm font-medium">Property type
        <select name="type" className="input font-normal"><option value="">Any</option><option value="home">Home</option><option value="apartment">Apartment</option><option value="land">Land</option><option value="commercial">Commercial</option></select></label>
      <label className="grid gap-1 text-sm font-medium">Max price
        <select name="max" className="input font-normal"><option value="">Any</option><option value="50000000">NPR 5 crore</option><option value="100000000">NPR 10 crore</option><option value="150000000">NPR 15 crore</option></select></label>
      <button className="btn self-end"><Search size={18} strokeWidth={1.75} />Search</button>
    </form>
  );
}
