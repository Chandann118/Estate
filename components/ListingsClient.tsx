'use client';
import { useEffect, useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import PropertyCard from './PropertyCard';
import { properties } from '@/lib/data';
const PAGE = 6;
export default function ListingsClient({ initial }: { initial: { q: string; type: string; max: string } }) {
  const [q, setQ] = useState(initial.q); const [type, setType] = useState(initial.type || 'all');
  const [status, setStatus] = useState('all'); const [max, setMax] = useState(Number(initial.max) || 500000000);
  const [sort, setSort] = useState('new'); const [shown, setShown] = useState(PAGE); const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return properties
      .filter((p) => (!t || `${p.title} ${p.location.city} ${p.location.state} ${p.location.address}`.toLowerCase().includes(t))
        && (type === 'all' || p.type === type) && (status === 'all' || p.status === status) && p.price <= max)
      .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [q, type, status, max, sort]);
  const reset = (fn: () => void) => { fn(); setShown(PAGE); };
  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="surface grid h-fit gap-4" aria-label="Filters">
        <label className="grid gap-1 text-sm font-medium">Location<input className="input font-normal" value={q} placeholder="City or area" onChange={(e) => reset(() => setQ(e.target.value))} /></label>
        <label className="grid gap-1 text-sm font-medium">Property type<select className="input font-normal" value={type} onChange={(e) => reset(() => setType(e.target.value))}>
          <option value="all">All types</option><option value="land">Land</option><option value="home">Home</option><option value="apartment">Apartment</option><option value="commercial">Commercial</option></select></label>
        <label className="grid gap-1 text-sm font-medium">Status<select className="input font-normal" value={status} onChange={(e) => reset(() => setStatus(e.target.value))}>
          <option value="all">Any status</option><option value="for_sale">For sale</option><option value="for_rent">For rent</option><option value="sold">Sold</option></select></label>
        <label className="grid gap-1 text-sm font-medium">Up to NPR {max.toLocaleString('en-NP')}
          <input type="range" min={100000} max={500000000} step={100000} value={max} onChange={(e) => reset(() => setMax(+e.target.value))} className="accent-ink" /></label>
      </aside>
      <div>
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">{list.length} properties</p>
          <select aria-label="Sort" className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
        </div>
        {!ready ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: PAGE }).map((_, i) => <div key={i} className="h-72 rounded-2xl bg-slate-200" />)}</div>
        ) : list.length === 0 ? (
          <div className="surface grid place-items-center gap-2 py-16 text-center"><SearchX size={24} strokeWidth={1.75} />
            <p className="font-medium">No properties match these filters</p><p className="text-sm text-slate-600">Raise the price limit or choose another type.</p></div>
        ) : (<>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.slice(0, shown).map((p) => <PropertyCard key={p.id} p={p} />)}</div>
          {shown < list.length && <div className="mt-6 text-center"><button className="btn-ghost" onClick={() => setShown(shown + PAGE)}>Load more</button></div>}
        </>)}
      </div>
    </div>
  );
}
