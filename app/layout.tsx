import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const desc = 'Buy, sell and rent land, homes, apartments and commercial property across Nepal with Aarav Sharma.';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Himalaya Estates Nepal', template: '%s | Himalaya Estates Nepal' }, description: desc,
  openGraph: { title: 'Himalaya Estates Nepal', description: desc, type: 'website' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-NP"><body className={`${inter.variable} font-sans`}><Navbar /><main>{children}</main><Footer /></body></html>;
}
