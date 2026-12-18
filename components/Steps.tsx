// One surface, steps separated by dividers (no cards inside cards).
export default function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="surface divide-y divide-slate-200 p-0">
      {items.map(([t, d], i) => (
        <li key={t} className="flex gap-4 p-6"><span className="w-5 text-sm font-semibold text-slate-500">{i + 1}</span>
          <div><h3 className="font-medium">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div></li>))}
    </ol>
  );
}
