import Link from 'next/link'
import { Package, Tag, LayoutDashboard, ExternalLink } from 'lucide-react'

export const metadata = {
  title: 'Admin · Splash Air',
  robots: { index: false, follow: false },
}

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/products/bulk-price', label: 'Bulk Price', icon: Tag },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/admin" className="font-display text-lg font-black text-navy">
            SPLASH <span className="text-cyan-DEFAULT">AIR</span>
            <span className="ml-2 rounded-md bg-navy/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">Admin</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900" target="_blank" rel="noreferrer">
            View site <ExternalLink size={14} />
          </Link>
        </div>
      </header>
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="w-56 shrink-0">
          <nav className="space-y-1">
            {nav.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-white hover:text-navy hover:shadow-sm"
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}
