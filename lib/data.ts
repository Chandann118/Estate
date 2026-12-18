import p from '@/data/properties.json';
import t from '@/data/testimonials.json';
import type { Property, Testimonial, Status } from '@/types';
export const properties = p as Property[];
export const testimonials = t as Testimonial[];
export const agent = { name: 'Aarav Sharma', phone: '+977 980-1234567', email: 'aarav@himalayanestates.demo', whatsapp: '9779801234567',
  address: 'Himalaya Estates, Lazimpat Road, Kathmandu 44600',
  photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80&auto=format&fit=crop' };
export const statusLabel: Record<Status, string> = { for_sale: 'For sale', for_rent: 'For rent', sold: 'Sold' };
export const bySlug = (s: string) => properties.find((x) => x.slug === s);
export const money = (x: Property) =>
  new Intl.NumberFormat('en-NP', { style: 'currency', currency: x.currency, maximumFractionDigits: 0 }).format(x.price) + (x.status === 'for_rent' ? '/month' : '');
export const mapSrc = (lat: number, lng: number) =>
  `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=mapnik&marker=${lat},${lng}`;
