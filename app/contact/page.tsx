import type { Metadata } from 'next';
import { Phone, Mail, MapPin, MessageCircle, Clock, Instagram, Facebook, Linkedin } from 'lucide-react';
import InquiryForm from '@/components/InquiryForm';
import { agent, mapSrc } from '@/lib/data';
export const metadata: Metadata = { title: 'Contact', description: 'Call, message or visit Aarav Sharma.' };
const ic = { size: 18, strokeWidth: 1.75 };
export default function Contact() {
  return (<div className="wrap grid gap-6 py-10 lg:grid-cols-2">
    <section className="surface"><h1 className="mb-4 text-2xl font-semibold">Send a message</h1>
      <InquiryForm submit="Send message" done="Message sent. Aarav will reply within one business day." fields={[{ name: 'name', label: 'Name' },{ name: 'email', label: 'Email', type: 'email' },{ name: 'phone', label: 'Phone', type: 'tel' },{ name: 'subject', label: 'Subject' },{ name: 'message', label: 'Message', type: 'textarea' }]} /></section>
    <section className="surface h-fit"><h2 className="font-semibold">Contact details</h2>
      <ul className="mt-3 grid gap-3 text-sm">
        <li className="flex items-center gap-2"><Phone {...ic} />{agent.phone}</li><li className="flex items-center gap-2"><Mail {...ic} />{agent.email}</li>
        <li className="flex items-center gap-2"><MapPin {...ic} />{agent.address}</li>
        <li><a className="flex items-center gap-2 underline" href={`https://wa.me/${agent.whatsapp}`}><MessageCircle {...ic} />Message on WhatsApp</a></li></ul>
      <h2 className="mt-6 border-t border-slate-200 pt-6 font-semibold">Business hours</h2>
      <ul className="mt-3 grid gap-1 text-sm text-slate-600"><li className="flex items-center gap-2"><Clock {...ic} />Mon–Fri, 9:00–18:00</li><li className="pl-[26px]">Sat, 10:00–14:00</li><li className="pl-[26px]">Sun, closed</li></ul>
      <iframe title="Office map" src={mapSrc(27.7193, 85.3204)} loading="lazy" className="mt-6 h-56 w-full rounded-lg border border-slate-200" />
      <ul className="mt-6 flex gap-3"><li><a href="#" aria-label="Instagram"><Instagram {...ic} /></a></li><li><a href="#" aria-label="Facebook"><Facebook {...ic} /></a></li><li><a href="#" aria-label="LinkedIn"><Linkedin {...ic} /></a></li></ul></section>
  </div>);
}
