'use client'

import { useState, useTransition, useRef } from 'react'
import Link from 'next/link'
import { signupAction } from '@/actions/auth'
import {
  ShieldIcon, UserIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon,
  ArrowRightIcon, AlertCircleIcon, CheckIcon, XIcon,
} from '@/components/icons'

// ─── Password strength engine ────────────────────────────────────────────────
function getStrength(pw: string): { score: number; label: string; color: string; checks: Record<string, boolean> } {
  const checks = {
    length: pw.length >= 8,
    uppercase: /[A-Z]/.test(pw),
    lowercase: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[^A-Za-z0-9]/.test(pw),
  }
  const score = Object.values(checks).filter(Boolean).length
  const map: Array<{ label: string; color: string }> = [
    { label: '', color: 'transparent' },
    { label: 'Very weak', color: '#ef4444' },
    { label: 'Weak', color: '#f97316' },
    { label: 'Fair', color: '#eab308' },
    { label: 'Good', color: '#22c55e' },
    { label: 'Strong', color: '#3b82f6' },
  ]
  return { score, ...map[score], checks }
}

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  const strength = getStrength(password)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)
    startTransition(async () => {
      const result = await signupAction(formData)
      if (result?.error) setError(result.error)
    })
  }

  const checks = [
    { key: 'length', label: '8+ characters' },
    { key: 'uppercase', label: 'Uppercase letter' },
    { key: 'number', label: 'Number' },
    { key: 'special', label: 'Special character' },
  ]

  return (
    <main style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: 460 }}>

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
            Create your account
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
            Join the ones who take auth seriously.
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

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Name */}
              <div>
                <label htmlFor="name" className="field-label">Full name</label>
                <div className="input-wrapper">
                  <UserIcon size={16} className="input-icon" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    className="input-field"
                    placeholder="Jane Smith"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="field-label">Email address</label>
                <div className="input-wrapper">
                  <MailIcon size={16} className="input-icon" />
                  <input
                    id="email"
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
                <label htmlFor="password" className="field-label">Password</label>
                <div className="input-wrapper">
                  <LockIcon size={16} className="input-icon" />
                  <input
                    id="password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field"
                    placeholder="Create a strong password"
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

                {/* Strength meter */}
                {password.length > 0 && (
                  <div>
                    <div className="strength-bar-track">
                      <div
                        className="strength-bar-fill"
                        style={{
                          width: `${(strength.score / 5) * 100}%`,
                          background: strength.color,
                        }}
                      />
                    </div>
                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      marginTop: 8, marginBottom: 10,
                    }}>
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Password strength</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: strength.color }}>
                        {strength.label}
                      </span>
                    </div>
                    {/* Checklist */}
                    <div style={{
                      display: 'grid', gridTemplateColumns: '1fr 1fr',
                      gap: '6px 16px',
                    }}>
                      {checks.map(({ key, label }) => {
                        const ok = strength.checks[key as keyof typeof strength.checks]
                        return (
                          <div key={key} style={{
                            display: 'flex', alignItems: 'center', gap: 6,
                            fontSize: 12, color: ok ? '#86efac' : 'var(--text-secondary)',
                            transition: 'color 0.2s',
                          }}>
                            {ok
                              ? <CheckIcon size={12} strokeWidth={3} />
                              : <XIcon size={12} />
                            }
                            {label}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary"
                disabled={isPending}
                style={{ width: '100%', marginTop: 4, padding: '14px' }}
                id="signup-submit"
              >
                {isPending ? (
                  <>
                    <span style={{
                      width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white', borderRadius: '50%',
                      display: 'inline-block', animation: 'spin 0.7s linear infinite',
                    }} />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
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
          Already have an account?{' '}
          <Link href="/auth/login" style={{
            color: '#60a5fa', textDecoration: 'none', fontWeight: 500,
          }}>
            Sign in →
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </main>
  )
}
