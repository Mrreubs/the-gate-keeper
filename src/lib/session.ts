import { getIronSession, IronSession } from 'iron-session'
import { cookies } from 'next/headers'

export interface SessionData {
  userId?: string
  name?: string
  email?: string
  isLoggedIn?: boolean
}

export const sessionOptions = {
  password:
    process.env.SESSION_SECRET ??
    'a-very-long-32-characters-or-more-secret-string-fallback',
  cookieName: 'gatekeeper-session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax' as const,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
}

export async function getSession(): Promise<IronSession<SessionData>> {
  return getIronSession<SessionData>(await cookies(), sessionOptions)
}
