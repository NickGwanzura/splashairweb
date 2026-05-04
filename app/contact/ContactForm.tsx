'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Check, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(9, 'Required'),
  subject: z.string().min(3, 'Required'),
  branch: z.string().optional(),
  message: z.string().min(10, 'Please provide more detail'),
})
type FormData = z.infer<typeof schema>

export function ContactForm({ branches }: { branches: string[] }) {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, type: 'contact' }) })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-100 bg-gradient-to-b from-green-50/80 to-white px-6 py-12 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-[0_12px_30px_-8px_rgba(34,197,94,0.6)]">
          <Check size={30} strokeWidth={3} className="text-white" />
        </div>
        <h3 className="mb-2 font-display text-xl font-bold text-navy">Message Sent</h3>
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-gray-500">
          We&apos;ll get back to you within <strong className="text-navy">1 business hour</strong>.
          For urgent queries, WhatsApp us directly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">Name *</label>
          <input
            {...register('name')}
            className={cn('field-input', errors.name && 'field-input-invalid')}
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p className="field-error">
              <AlertCircle size={12} />
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label className="field-label">Phone *</label>
          <input
            {...register('phone')}
            className={cn('field-input tabular-nums', errors.phone && 'field-input-invalid')}
            placeholder="+263 77 123 4567"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="field-error">
              <AlertCircle size={12} />
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>
      <div>
        <label className="field-label">Email *</label>
        <input
          {...register('email')}
          type="email"
          className={cn('field-input', errors.email && 'field-input-invalid')}
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="field-error">
            <AlertCircle size={12} />
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label">Subject *</label>
          <input
            {...register('subject')}
            className={cn('field-input', errors.subject && 'field-input-invalid')}
            placeholder="Enquiry about..."
            aria-invalid={!!errors.subject}
          />
          {errors.subject && (
            <p className="field-error">
              <AlertCircle size={12} />
              {errors.subject.message}
            </p>
          )}
        </div>
        <div>
          <label className="field-label">Branch (optional)</label>
          <select {...register('branch')} className="field-input">
            <option value="">Any branch</option>
            {branches.map(b => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="field-label">Message *</label>
        <textarea
          {...register('message')}
          rows={5}
          className={cn('field-input resize-none', errors.message && 'field-input-invalid')}
          placeholder="Tell us what you need..."
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="field-error">
            <AlertCircle size={12} />
            {errors.message.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} className={isSubmitting ? 'animate-pulse' : ''} />
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}
