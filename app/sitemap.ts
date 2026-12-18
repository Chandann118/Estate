import type { MetadataRoute } from 'next';
import { properties } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap {
  const b = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [...['', '/listings', '/buy', '/sell', '/about', '/contact'].map((p) => ({ url: b + p })), ...properties.map((p) => ({ url: `${b}/listings/${p.slug}` }))];
}
