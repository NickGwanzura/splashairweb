'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Trash2, Pencil, Check, X } from 'lucide-react'

type Row = {
  id: string
  name: string
  brand: string
  category: string
  priceUSD: number
  inStock: boolean
  isFeatured: boolean
}

export function ProductsTable({ initialProducts }: { initialProducts: Row[] }) {
  const router = useRouter()
  const [rows, setRows] = useState<Row[]>(initialProducts)
  const [editingPrice, setEditingPrice] = useState<string | null>(null)
  const [draftPrice, setDraftPrice] = useState<string>('')
  const [, startTransition] = useTransition()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function patch(id: string, body: object) {
    setBusyId(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error((await res.json()).error ?? 'Update failed')
      const { product } = await res.json()
      setRows(prev => prev.map(r => (r.id === id ? { ...r, ...product } : r)))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusyId(null)
    }
  }

  async function destroy(id: string) {
    if (!confirm(`Delete product ${id}? This cannot be undone.`)) return
    setBusyId(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error((await res.json()).error ?? 'Delete failed')
      setRows(prev => prev.filter(r => r.id !== id))
      startTransition(() => router.refresh())
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusyId(null)
    }
  }

  function startEdit(row: Row) {
    setEditingPrice(row.id)
    setDraftPrice(row.priceUSD.toString())
  }

  async function commitPrice(id: string) {
    const value = Number(draftPrice)
    if (Number.isNaN(value) || value < 0) {
      setError('Price must be a non-negative number')
      return
    }
    await patch(id, { priceUSD: value })
    setEditingPrice(null)
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      {error && (
        <div className="border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800">{error}</div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-4 py-2.5">Product</th>
              <th className="px-4 py-2.5">Brand</th>
              <th className="px-4 py-2.5">Category</th>
              <th className="px-4 py-2.5">Price (USD)</th>
              <th className="px-4 py-2.5">In stock</th>
              <th className="px-4 py-2.5">Featured</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-gray-400">No products match.</td>
              </tr>
            )}
            {rows.map(r => (
              <tr key={r.id} className="border-t border-gray-100">
                <td className="px-4 py-2.5">
                  <p className="font-semibold text-navy">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.id}</p>
                </td>
                <td className="px-4 py-2.5">{r.brand}</td>
                <td className="px-4 py-2.5 capitalize">{r.category}</td>
                <td className="px-4 py-2.5 tabular-nums">
                  {editingPrice === r.id ? (
                    <span className="inline-flex items-center gap-1">
                      <input
                        type="number"
                        step="0.01"
                        value={draftPrice}
                        onChange={e => setDraftPrice(e.target.value)}
                        className="w-24 rounded border border-gray-200 px-2 py-1 text-sm"
                        autoFocus
                      />
                      <button
                        onClick={() => commitPrice(r.id)}
                        disabled={busyId === r.id}
                        className="rounded bg-green-500 p-1 text-white hover:bg-green-600 disabled:opacity-50"
                        aria-label="Save"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => setEditingPrice(null)}
                        className="rounded bg-gray-200 p-1 text-gray-600 hover:bg-gray-300"
                        aria-label="Cancel"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ) : (
                    <button
                      onClick={() => startEdit(r)}
                      className="rounded px-2 py-0.5 hover:bg-gray-100"
                    >
                      ${r.priceUSD.toFixed(2)}
                    </button>
                  )}
                </td>
                <td className="px-4 py-2.5">
                  <Toggle value={r.inStock} onChange={v => patch(r.id, { inStock: v })} disabled={busyId === r.id} />
                </td>
                <td className="px-4 py-2.5">
                  <Toggle value={r.isFeatured} onChange={v => patch(r.id, { isFeatured: v })} disabled={busyId === r.id} />
                </td>
                <td className="px-4 py-2.5 text-right">
                  <Link
                    href={`/admin/products/${r.id}`}
                    className="mr-2 inline-flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-700 hover:border-cyan-DEFAULT hover:text-navy"
                  >
                    <Pencil size={12} /> Edit
                  </Link>
                  <button
                    onClick={() => destroy(r.id)}
                    disabled={busyId === r.id}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Toggle({ value, onChange, disabled }: { value: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      onClick={() => onChange(!value)}
      disabled={disabled}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
        value ? 'bg-cyan-DEFAULT' : 'bg-gray-300'
      } disabled:opacity-50`}
      role="switch"
      aria-checked={value}
    >
      <span
        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
          value ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}
