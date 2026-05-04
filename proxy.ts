import { NextResponse, type NextRequest } from 'next/server'

const REALM = 'Splash Air Admin'

function unauthorized() {
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"` },
  })
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i++) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return mismatch === 0
}

export function proxy(req: NextRequest) {
  const adminUser = process.env.ADMIN_USER
  const adminPass = process.env.ADMIN_PASSWORD
  if (!adminUser || !adminPass) {
    return new NextResponse(
      'Admin credentials not configured. Set ADMIN_USER and ADMIN_PASSWORD env vars.',
      { status: 503 },
    )
  }

  const header = req.headers.get('authorization')
  if (!header?.startsWith('Basic ')) return unauthorized()

  let user = ''
  let pass = ''
  try {
    const decoded = atob(header.slice(6))
    const idx = decoded.indexOf(':')
    user = decoded.slice(0, idx)
    pass = decoded.slice(idx + 1)
  } catch {
    return unauthorized()
  }

  if (!timingSafeEqual(user, adminUser) || !timingSafeEqual(pass, adminPass)) {
    return unauthorized()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*'],
}
