'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const BRANDS = ['', 'LG', 'Midea', 'Daikin', 'Carrier', 'Gree', 'Aux', 'Other']
const CATEGORIES = ['', 'residential', 'commercial', 'refrigeration', 'spares']

export function BulkPriceForm() {
  const router = useRouter()
  const [mode, setMode] = useState<'percent' | 'flat'>('percent')
  const [percent, setPercent] = useState('10')
  const [flat, setFlat] = useState('')
  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ updated: number } | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function submit() {
    if (mode === 'percent' && (!percent || isNaN(Number(percent)))) {
      setError('Enter a numeric percentage')
      return
    }
    if (mode === 'flat' && (!flat || isNaN(Number(flat)) || Number(flat) < 0)) {
      setError('Enter a non-negative price')
      return
    }
    const body = {
      filter: {
        ...(category ? { category } : {}),
        ...(brand ? { brand } : {}),
      },
      ...(mode === 'percent' ? { percentDelta: Number(percent) } : { setPriceUSD: Number(flat) }),
    }
    const summary =
      mode === 'percent'
        ? `Apply ${Number(percent) >= 0 ? '+' : ''}${percent}% to ${describe(category, brand)}?`
        : `Set price to $${Number(flat).toFixed(2)} for ${describe(category, brand)}?`
    if (!confirm(summary)) return

    setBusy(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch('/api/admin/products/bulk-price', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed')
      setResult({ updated: data.updated })
      router.refresh()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-5 rounded-xl border border-gray-200 bg-white p-5">
      {error && <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</div>}
      {result && (
        <div className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          Updated <strong>{result.updated}</strong> product{result.updated === 1 ? '' : 's'}.
        </div>
      )}

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Scope</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-gray-700">Category (optional)</span>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm">
              {CATEGORIES.map(c => <option key={c} value={c}>{c || 'All'}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-gray-700">Brand (optional)</span>
            <select value={brand} onChange={e => setBrand(e.target.value)} className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm">
              {BRANDS.map(b => <option key={b} value={b}>{b || 'All'}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Adjustment</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('percent')}
            className={`rounded-md border px-3 py-1.5 text-sm ${mode === 'percent' ? 'border-cyan-DEFAULT bg-cyan-pale text-navy' : 'border-gray-200 text-gray-500'}`}
          >
            Percentage delta
          </button>
          <button
            type="button"
            onClick={() => setMode('flat')}
            className={`rounded-md border px-3 py-1.5 text-sm ${mode === 'flat' ? 'border-cyan-DEFAULT bg-cyan-pale text-navy' : 'border-gray-200 text-gray-500'}`}
          >
            Set flat price
          </button>
        </div>

        {mode === 'percent' ? (
          <label className="mt-3 block">
            <span className="mb-1 block text-xs font-semibold text-gray-700">Percent change</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="0.1"
                value={percent}
                onChange={e => setPercent(e.target.value)}
                className="w-32 rounded-md border border-gray-200 px-3 py-2 text-sm tabular-nums"
              />
              <span className="text-sm text-gray-500">%</span>
              <span className="ml-2 text-xs text-gray-400">e.g. <code>10</code> = +10%, <code>-5</code> = −5%</span>
            </div>
          </label>
        ) : (
          <label className="mt-3 block">
            <span className="mb-1 block text-xs font-semibold text-gray-700">New price (USD)</span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">$</span>
              <input
                type="number"
                step="0.01"
                value={flat}
                onChange={e => setFlat(e.target.value)}
                className="w-40 rounded-md border border-gray-200 px-3 py-2 text-sm tabular-nums"
              />
            </div>
          </label>
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={submit}
          disabled={busy}
          className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-mid disabled:opacity-50"
        >
          {busy ? 'Updating…' : 'Apply'}
        </button>
      </div>
    </div>
  )
}

function describe(category: string, brand: string) {
  const parts: string[] = []
  if (brand) parts.push(brand)
  if (category) parts.push(category)
  return parts.length ? parts.join(' · ') : 'all products'
}
