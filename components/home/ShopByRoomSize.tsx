import Link from 'next/link'
import Image from 'next/image'

const roomSizes = [
  { label: 'Small', size: 'Up to 18m²', href: '/air-conditioning/by-room-size', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80', btu: '9,000 BTU' },
  { label: 'Medium', size: '19m² – 27m²', href: '/air-conditioning/by-room-size', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=600&q=80', btu: '12,000 BTU' },
  { label: 'Large', size: '28m² – 36m²', href: '/air-conditioning/by-room-size', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80', btu: '18,000 BTU' },
  { label: 'Extra-Large', size: '37m² – 45m²', href: '/air-conditioning/by-room-size', image: 'https://images.unsplash.com/photo-1576773689115-5cd2b0223523?auto=format&fit=crop&w=600&q=80', btu: '24,000 BTU' },
  { label: 'Oversized', size: '46m² – 70m²', href: '/air-conditioning/by-room-size', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80', btu: '30,000+ BTU' },
]

export function ShopByRoomSize() {
  return (
    <section className="bg-ice py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 text-center">
          <p className="section-eyebrow justify-center">Find Your Perfect Fit</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy md:text-4xl lg:text-[2.625rem]">
            Shop by Room Size
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Not sure which BTU rating you need? Select your room size and we&apos;ll show you the right units.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {roomSizes.map(room => (
            <Link
              key={room.label}
              href={room.href}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-navy shadow-[0_8px_22px_-10px_rgba(11,31,58,0.4)] ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgba(11,31,58,0.5)] hover:ring-cyan-light/40"
            >
              <Image
                src={room.image}
                alt={`${room.label} room`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              {/* Layered gradient for depth */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent transition-opacity duration-300 group-hover:from-navy/95" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-cyan-DEFAULT/0 via-transparent to-cyan-DEFAULT/0 transition-all duration-300 group-hover:from-cyan-DEFAULT/15" />

              {/* BTU chip — top right */}
              <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-light backdrop-blur-md tabular-nums shadow-[0_4px_12px_-4px_rgba(0,0,0,0.4)]">
                {room.btu}
              </span>

              <div className="relative p-4">
                <p className="font-display text-sm font-bold text-white sm:text-base">{room.label}</p>
                <p className="mt-0.5 text-xs text-zinc-300 tabular-nums">{room.size}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-light opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Shop now
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
