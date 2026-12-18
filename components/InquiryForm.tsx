'use client';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Check } from 'lucide-react';
export type Field = { name: string; label: string; type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'file'; options?: string[]; optional?: boolean };
// Mock submit: shows a confirmation and resets. Replace onSubmit with a real API call.
export default function InquiryForm({ fields, submit, done }: { fields: Field[]; submit: string; done: string }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Record<string, any>>();
  const [sent, setSent] = useState(false);
  const onSubmit = () => { setSent(true); reset(); setTimeout(() => setSent(false), 4000); };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      {fields.map((f) => {
        const rules = { required: f.optional ? false : `${f.label} is required`,
          ...(f.type === 'email' && { pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email, like name@example.com' } }),
          ...(f.type === 'tel' && { minLength: { value: 7, message: 'Enter a phone number with at least 7 digits' } }) };
        return (
          <div key={f.name} className="grid gap-1">
            <label htmlFor={f.name} className="text-sm font-medium">{f.label}</label>
            {f.type === 'textarea' ? <textarea id={f.name} rows={4} className="input" {...register(f.name, rules)} />
              : f.type === 'select' ? <select id={f.name} className="input" {...register(f.name, rules)}><option value="">Select</option>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
              : <input id={f.name} type={f.type || 'text'} className="input" {...register(f.name, rules)} />}
            {errors[f.name] && <p role="alert" className="text-xs text-red-700">{String(errors[f.name]?.message)}</p>}
          </div>);
      })}
      <button className="btn">{submit}</button>
      {sent && <p role="status" className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm text-white"><Check size={16} strokeWidth={1.75} />{done}</p>}
    </form>
  );
}
