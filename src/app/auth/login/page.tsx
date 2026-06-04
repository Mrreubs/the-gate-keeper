'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { loginAction } from '@/actions/auth'
import {
  ShieldIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon,
  ArrowRightIcon, AlertCircleIcon,
} from '@/components/icons'

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await loginAction(formData)
      if (result?.error) setError(result.error)
    })
  }

  return (
    <main style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>

        {/* ── Header ── */}
        <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 32 }}>
            <div className="logo-mark logo-pulse" style={{ width: 48, height: 48, borderRadius: 14 }}>
              <ShieldIcon size={22} />
            </div>
          </Link>
          <h1 style={{
            fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em',
            color: '#f1f5f9', marginBottom: 10,
          }}>
            Welcome back
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
            The door is waiting. Prove you belong.
          </p>
        </div>

        {/* ── Card ── */}
        <div className="glass-card animate-fade-up-delay-1" style={{ padding: '36px 32px' }}>

          {/* Error */}
          {error && (
            <div className="alert alert-error" style={{ marginBottom: 24 }}>
              <AlertCircleIcon size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Email */}
              <div>
                <label htmlFor="login-email" className="field-label">Email address</label>
                <div className="input-wrapper">
                  <MailIcon size={16} className="input-icon" />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="input-field"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <label htmlFor="login-password" className="field-label" style={{ marginBottom: 0 }}>
                    Password
                  </label>
                </div>
                <div className="input-wrapper">
                  <LockIcon size={16} className="input-icon" />
                  <input
                    id="login-password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className="input-field"
                    placeholder="Your password"
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: 'absolute', right: 14, top: '50%',
                      transform: 'translateY(-50%)', background: 'none',
                      border: 'none', color: 'var(--text-secondary)',
                      cursor: 'pointer', padding: 2, display: 'flex',
                      transition: 'color 0.2s',
                    }}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary"
                disabled={isPending}
                style={{ width: '100%', marginTop: 4, padding: '14px' }}
                id="login-submit"
              >
                {isPending ? (
                  <>
                    <span style={{
                      width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white', borderRadius: '50%',
                      display: 'inline-block', animation: 'spin 0.7s linear infinite',
                    }} />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRightIcon size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* ── Footer link ── */}
        <p className="animate-fade-up-delay-2" style={{
          textAlign: 'center', marginTop: 24,
          color: 'var(--text-secondary)', fontSize: 14,
        }}>
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" style={{
            color: '#60a5fa', textDecoration: 'none', fontWeight: 500,
          }}>
            Create one →
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </main>
  )
}
