'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, Check, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(9, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email').optional().or(z.literal('')),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface ProductEnquiryFormProps {
  productName: string
  onClose?: () => void
}

export function ProductEnquiryForm({ productName, onClose }: ProductEnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, product: productName }),
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-100 bg-gradient-to-b from-green-50/80 to-white px-6 py-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-[0_10px_28px_-8px_rgba(34,197,94,0.55)]">
          <Check size={28} strokeWidth={3} className="text-white" />
        </div>
        <h3 className="mb-1.5 font-display text-lg font-bold text-navy">Enquiry Sent</h3>
        <p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-500">
          We&apos;ll get back to you on WhatsApp or email within{' '}
          <strong className="text-navy">1 business hour</strong>.
        </p>
        {onClose && (
          <button
            onClick={onClose}
            className="mt-5 text-sm font-semibold text-cyan-DEFAULT hover:underline"
          >
            Close
          </button>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <p className="rounded-lg border border-cyan-light/20 bg-cyan-pale/40 px-3 py-2 text-xs text-gray-600">
        Enquiring about: <strong className="text-navy">{productName}</strong>
      </p>
      <div>
        <label className="field-label">Your Name *</label>
        <input
          {...register('name')}
          className={cn('field-input', errors.name && 'field-input-invalid')}
          placeholder="Tatenda Moyo"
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
        <label className="field-label">Phone / WhatsApp *</label>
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
      <div>
        <label className="field-label">Email (optional)</label>
        <input
          {...register('email')}
          type="email"
          className={cn('field-input', errors.email && 'field-input-invalid')}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label className="field-label">Message (optional)</label>
        <textarea
          {...register('message')}
          rows={3}
          className="field-input resize-none"
          placeholder="Any specific questions or requirements..."
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} className={isSubmitting ? 'animate-pulse' : ''} />
        {isSubmitting ? 'Sending…' : 'Send Enquiry'}
      </button>
    </form>
  )
}
