import type { Metadata } from 'next';
import ListingsClient from '@/components/ListingsClient';
export const metadata: Metadata = { title: 'Listings', description: 'Browse land, homes, apartments and commercial property for sale or rent.' };
export default function Listings({ searchParams }: { searchParams: { q?: string; type?: string; max?: string } }) {
  return (<div className="wrap py-10"><h1 className="mb-6 text-3xl font-semibold tracking-tight">Listings</h1>
    <ListingsClient initial={{ q: searchParams.q || '', type: searchParams.type || '', max: searchParams.max || '' }} /></div>);
}
