'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const BRANDS = ['LG', 'Midea', 'Daikin', 'Carrier', 'Gree', 'Aux', 'Other']
const CATEGORIES = ['residential', 'commercial', 'refrigeration', 'spares']
const BADGES = ['', 'New', 'Sale', 'Solar Ready', 'Best Seller']

type Initial = {
  id?: string
  slug?: string
  name?: string
  brand?: string
  category?: string
  subCategory?: string
  btu?: number | null
  roomSizeMin?: number | null
  roomSizeMax?: number | null
  isInverter?: boolean
  hasWifi?: boolean
  energyRating?: string | null
  priceUSD?: number
  originalPriceUSD?: number | null
  images?: string[]
  description?: string
  specs?: Record<string, string>
  inStock?: boolean
  isFeatured?: boolean
  badge?: string | null
}

export function ProductForm({ initial, mode }: { initial?: Initial; mode: 'create' | 'edit' }) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [imagesText, setImagesText] = useState((initial?.images ?? []).join('\n'))
  const [specsText, setSpecsText] = useState(
    Object.entries(initial?.specs ?? {})
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n'),
  )

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const fd = new FormData(e.currentTarget)
    const num = (k: string) => {
      const v = fd.get(k)
      return v === null || v === '' ? null : Number(v)
    }
    const bool = (k: string) => fd.get(k) === 'on'

    const images = imagesText.split('\n').map(s => s.trim()).filter(Boolean)
    const specs: Record<string, string> = {}
    for (const line of specsText.split('\n')) {
      const idx = line.indexOf(':')
      if (idx > 0) specs[line.slice(0, idx).trim()] = line.slice(idx + 1).trim()
    }

    const payload: Record<string, unknown> = {
      slug: fd.get('slug'),
      name: fd.get('name'),
      brand: fd.get('brand'),
      category: fd.get('category'),
      subCategory: fd.get('subCategory'),
      btu: num('btu'),
      roomSizeMin: num('roomSizeMin'),
      roomSizeMax: num('roomSizeMax'),
      isInverter: bool('isInverter'),
      hasWifi: bool('hasWifi'),
      energyRating: fd.get('energyRating') || null,
      priceUSD: Number(fd.get('priceUSD')),
      originalPriceUSD: num('originalPriceUSD'),
      images,
      description: fd.get('description'),
      specs,
      inStock: bool('inStock'),
      isFeatured: bool('isFeatured'),
      badge: fd.get('badge') || null,
    }
    if (mode === 'create') payload.id = fd.get('id')

    const url = mode === 'create' ? '/api/admin/products' : `/api/admin/products/${initial?.id}`
    const method = mode === 'create' ? 'POST' : 'PATCH'
    try {
      const res = await fetch(url, {
        method,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error ?? `${res.status} ${res.statusText}`)
      }
      router.push('/admin/products')
      router.refresh()
    } catch (err) {
      setError((err as Error).message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</div>
      )}

      <Section title="Identity">
        <Field label="ID" hint="Stable internal id, e.g. lg-12k-inv">
          <input
            name="id"
            required
            defaultValue={initial?.id ?? ''}
            disabled={mode === 'edit'}
            className="input disabled:bg-gray-100 disabled:text-gray-500"
          />
        </Field>
        <Field label="Slug" hint="URL slug, lowercase letters/digits/hyphens">
          <input name="slug" required defaultValue={initial?.slug ?? ''} className="input" />
        </Field>
        <Field label="Name">
          <input name="name" required defaultValue={initial?.name ?? ''} className="input" />
        </Field>
      </Section>

      <Section title="Categorisation">
        <Field label="Brand">
          <select name="brand" required defaultValue={initial?.brand ?? 'LG'} className="input">
            {BRANDS.map(b => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Field label="Category">
          <select name="category" required defaultValue={initial?.category ?? 'residential'} className="input">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Sub-category" hint="e.g. split-unit, cassette, condensing-unit">
          <input name="subCategory" required defaultValue={initial?.subCategory ?? ''} className="input" />
        </Field>
        <Field label="Badge">
          <select name="badge" defaultValue={initial?.badge ?? ''} className="input">
            {BADGES.map(b => <option key={b} value={b}>{b || '— none —'}</option>)}
          </select>
        </Field>
      </Section>

      <Section title="Pricing & stock">
        <Field label="Price (USD)">
          <input name="priceUSD" type="number" step="0.01" required defaultValue={initial?.priceUSD ?? ''} className="input" />
        </Field>
        <Field label="Original price (USD)" hint="For struck-through 'was' price">
          <input name="originalPriceUSD" type="number" step="0.01" defaultValue={initial?.originalPriceUSD ?? ''} className="input" />
        </Field>
        <Field label="In stock"><Checkbox name="inStock" defaultChecked={initial?.inStock ?? true} /></Field>
        <Field label="Featured"><Checkbox name="isFeatured" defaultChecked={initial?.isFeatured ?? false} /></Field>
      </Section>

      <Section title="Specifications (HVAC)">
        <Field label="BTU">
          <input name="btu" type="number" defaultValue={initial?.btu ?? ''} className="input" />
        </Field>
        <Field label="Room size min (m²)">
          <input name="roomSizeMin" type="number" defaultValue={initial?.roomSizeMin ?? ''} className="input" />
        </Field>
        <Field label="Room size max (m²)">
          <input name="roomSizeMax" type="number" defaultValue={initial?.roomSizeMax ?? ''} className="input" />
        </Field>
        <Field label="Energy rating">
          <input name="energyRating" placeholder="A++" defaultValue={initial?.energyRating ?? ''} className="input" />
        </Field>
        <Field label="Inverter"><Checkbox name="isInverter" defaultChecked={initial?.isInverter ?? false} /></Field>
        <Field label="Wi-Fi"><Checkbox name="hasWifi" defaultChecked={initial?.hasWifi ?? false} /></Field>
      </Section>

      <Section title="Content">
        <Field label="Description" full>
          <textarea name="description" required rows={4} defaultValue={initial?.description ?? ''} className="input" />
        </Field>
        <Field label="Image URLs" hint="One per line" full>
          <textarea
            value={imagesText}
            onChange={e => setImagesText(e.target.value)}
            rows={3}
            className="input font-mono text-xs"
            placeholder="https://images.unsplash.com/photo-..."
          />
        </Field>
        <Field label="Specs" hint="One per line, key: value" full>
          <textarea
            value={specsText}
            onChange={e => setSpecsText(e.target.value)}
            rows={5}
            className="input font-mono text-xs"
            placeholder={'Cooling Capacity: 12,000 BTU/hr\nWarranty: 3 Years'}
          />
        </Field>
      </Section>

      <div className="flex items-center justify-end gap-2">
        <button type="button" onClick={() => router.back()} className="rounded-md border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-white">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-mid disabled:opacity-50">
          {saving ? 'Saving…' : mode === 'create' ? 'Create product' : 'Save changes'}
        </button>
      </div>

      <style>{`
        .input {
          width: 100%;
          border: 1px solid rgb(229 231 235);
          border-radius: 0.375rem;
          padding: 0.5rem 0.625rem;
          font-size: 0.875rem;
          background: white;
        }
        .input:focus { outline: none; border-color: #00C5EF; box-shadow: 0 0 0 3px rgba(0,197,239,0.15); }
      `}</style>
    </form>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-xl border border-gray-200 bg-white p-5">
      <legend className="px-2 font-display text-sm font-bold uppercase tracking-wider text-gray-500">{title}</legend>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

function Field({ label, hint, full, children }: { label: string; hint?: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1 block text-xs font-semibold text-gray-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-gray-400">{hint}</span>}
    </label>
  )
}

function Checkbox({ name, defaultChecked }: { name: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-2">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 accent-cyan-DEFAULT" />
      <span className="text-xs text-gray-500">Enabled</span>
    </label>
  )
}
