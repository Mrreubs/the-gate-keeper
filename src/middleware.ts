import { NextRequest, NextResponse } from 'next/server'

// Protected paths — anything under /dashboard
const PROTECTED = ['/dashboard']
// Auth paths — redirect logged-in users away from these
const AUTH_PATHS = ['/auth/login', '/auth/register']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const sessionCookie = request.cookies.get('gatekeeper-session')
  const isLoggedIn = !!sessionCookie?.value

  // Redirect unauthenticated users away from protected routes
  const isProtected = PROTECTED.some((path) => pathname.startsWith(path))
  if (isProtected && !isLoggedIn) {
    const loginUrl = new URL('/auth/login', request.url)
    loginUrl.searchParams.set('from', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Redirect authenticated users away from auth pages
  const isAuthPage = AUTH_PATHS.some((path) => pathname.startsWith(path))
  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/auth/:path*'],
}
