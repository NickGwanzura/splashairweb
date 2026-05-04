'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send } from 'lucide-react'

const schema = z.object({
  companyName: z.string().min(2, 'Required'),
  contactName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(9, 'Required'),
  city: z.string().min(2, 'Required'),
  businessType: z.enum(['Contractor', 'Retailer', 'Developer', 'Institution', 'Other']),
  monthlySpend: z.string().min(1, 'Required'),
  message: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const inp = 'w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-light focus:outline-none'
  const err = 'mt-1 text-xs text-red-500'

  const onSubmit = async (data: FormData) => {
    await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, type: 'wholesale' }) })
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="rounded-2xl bg-green-50 p-8 text-center border border-green-100">
      <div className="text-4xl mb-3">✅</div>
      <h3 className="font-display text-lg font-bold text-navy mb-2">Application Received!</h3>
      <p className="text-sm text-gray-500">Our trade team will contact you within 1 business day.</p>
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div><label className="block text-sm font-semibold text-navy mb-1">Company Name *</label><input {...register('companyName')} className={inp} placeholder="Acme HVAC Ltd" />{errors.companyName && <p className={err}>{errors.companyName.message}</p>}</div>
        <div><label className="block text-sm font-semibold text-navy mb-1">Contact Name *</label><input {...register('contactName')} className={inp} placeholder="Tatenda Moyo" />{errors.contactName && <p className={err}>{errors.contactName.message}</p>}</div>
      </div>
      <div><label className="block text-sm font-semibold text-navy mb-1">Email *</label><input {...register('email')} type="email" className={inp} placeholder="you@company.co.zw" />{errors.email && <p className={err}>{errors.email.message}</p>}</div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="block text-sm font-semibold text-navy mb-1">Phone *</label><input {...register('phone')} className={inp} placeholder="+263 77 123 4567" />{errors.phone && <p className={err}>{errors.phone.message}</p>}</div>
        <div><label className="block text-sm font-semibold text-navy mb-1">City *</label><input {...register('city')} className={inp} placeholder="Harare" />{errors.city && <p className={err}>{errors.city.message}</p>}</div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-navy mb-1">Business Type *</label>
          <select {...register('businessType')} className={inp}>
            <option value="">Select...</option>
            {['Contractor', 'Retailer', 'Developer', 'Institution', 'Other'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.businessType && <p className={err}>{errors.businessType.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-navy mb-1">Est. Monthly Spend *</label>
          <select {...register('monthlySpend')} className={inp}>
            <option value="">Select...</option>
            {['Under $500', '$500 – $2,000', '$2,000 – $5,000', '$5,000 – $20,000', 'Over $20,000'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.monthlySpend && <p className={err}>{errors.monthlySpend.message}</p>}
        </div>
      </div>
      <div><label className="block text-sm font-semibold text-navy mb-1">Additional Notes</label><textarea {...register('message')} rows={3} className={inp + ' resize-none'} placeholder="Tell us about your business..." /></div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full disabled:opacity-60"><Send size={16} />{isSubmitting ? 'Submitting...' : 'Submit Application'}</button>
    </form>
  )
}
