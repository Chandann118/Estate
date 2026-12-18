'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [i, setI] = useState(0); const [zoom, setZoom] = useState(false);
  return (
    <div className="grid gap-2">
      <button onClick={() => setZoom(true)} aria-label="Enlarge photo"><img src={images[i]} alt={`${title}, photo ${i + 1}`} className="aspect-[16/9] w-full rounded-xl object-cover" /></button>
      <ul className="grid grid-cols-5 gap-2">
        {images.map((s, k) => <li key={s}><button onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`} aria-pressed={k === i}
          className={`block w-full overflow-hidden rounded-lg border-2 transition-colors duration-200 ease-out ${k === i ? 'border-ink' : 'border-transparent'}`}>
          <img src={s} alt="" className="aspect-[4/3] w-full object-cover" /></button></li>)}
      </ul>
      {zoom && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4" onClick={() => setZoom(false)}>
          <button className="absolute right-4 top-4 text-white" aria-label="Close"><X size={24} strokeWidth={1.75} /></button>
          <img src={images[i]} alt={title} className="max-h-full max-w-full rounded-xl" />
        </div>)}
    </div>
  );
}
