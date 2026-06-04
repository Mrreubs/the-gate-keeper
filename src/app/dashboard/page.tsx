import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { logoutAction } from '@/actions/auth'
import { ShieldIcon, LogOutIcon, UserIcon, KeyIcon, ZapIcon, GlobeIcon } from '@/components/icons'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const session = await getSession()

  if (!session.isLoggedIn || !session.userId) {
    redirect('/auth/login')
  }

  const name = session.name ?? 'User'
  const email = session.email ?? ''
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const joinedDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <main style={{ minHeight: '100vh', padding: '0 0 60px' }}>

      {/* ── Top bar ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 40px', borderBottom: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(2,4,9,0.85)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="logo-mark" style={{ width: 34, height: 34, borderRadius: 10 }}>
            <ShieldIcon size={16} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em', color: '#f1f5f9' }}>
            Gate<span className="gradient-text">keeper</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: 'white',
          }}>
            {initials}
          </div>

          <form action={logoutAction}>
            <button
              type="submit"
              id="logout-btn"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '8px 16px', background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: 10, color: '#fca5a5',
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <LogOutIcon size={15} />
              Log out
            </button>
          </form>
        </div>
      </nav>

      {/* ── Content ── */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 24px 0' }}>

        {/* Welcome hero */}
        <div className="animate-fade-up" style={{ marginBottom: 48 }}>
          <div className="badge" style={{ marginBottom: 20 }}>
            <ZapIcon size={12} />
            You&apos;re in. The door held.
          </div>
          <h1 style={{
            fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900,
            letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 12,
          }}>
            <span className="gradient-text-white">Welcome back,</span>
            <br />
            <span className="gradient-text">{name}</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
            Your session is active and your data is secure.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16, marginBottom: 32,
        }}>

          {/* Profile card */}
          <div className="glass-card animate-fade-up-delay-1" style={{ padding: '28px', gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%',
                background: 'linear-gradient(135deg, #3b82f6, #6366f1, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, fontWeight: 800, color: 'white',
                boxShadow: '0 0 0 3px rgba(99,102,241,0.3), 0 8px 32px rgba(59,130,246,0.2)',
                flexShrink: 0,
              }}>
                {initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h2 style={{
                  fontSize: 22, fontWeight: 700, color: '#f1f5f9',
                  letterSpacing: '-0.02em', marginBottom: 4,
                }}>
                  {name}
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 12 }}>
                  {email}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <span className="badge">
                    <ShieldIcon size={11} />
                    Authenticated
                  </span>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '6px 14px',
                    background: 'rgba(34,197,94,0.1)',
                    border: '1px solid rgba(34,197,94,0.2)',
                    borderRadius: 99, fontSize: 12, fontWeight: 500, color: '#86efac',
                    letterSpacing: '0.05em',
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: '50%',
                      background: '#22c55e',
                      boxShadow: '0 0 6px #22c55e',
                      display: 'inline-block',
                    }} />
                    Session active
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security card */}
          <div className="glass-card animate-fade-up-delay-2" style={{ padding: '28px' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, marginBottom: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
              color: '#60a5fa',
            }}>
              <KeyIcon size={20} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f1f5f9', marginBottom: 16 }}>
              Security status
            </h3>
            {[
              { label: 'Password', value: 'bcrypt · cost 12', ok: true },
              { label: 'Session', value: 'HTTP-only cookie', ok: true },
              { label: 'Transport', value: 'Secured', ok: true },
            ].map((row) => (
              <div key={row.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontSize: 14,
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                <span style={{ color: '#86efac', fontWeight: 500, fontSize: 13 }}>
                  ✓ {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Session card */}
          <div className="glass-card animate-fade-up-delay-3" style={{ padding: '28px' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, marginBottom: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
              color: '#a78bfa',
            }}>
              <GlobeIcon size={20} />
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f1f5f9', marginBottom: 16 }}>
              Session info
            </h3>
            {[
              { label: 'Status', value: 'Active' },
              { label: 'Expires', value: '7 days' },
              { label: 'Access', value: joinedDate },
            ].map((row) => (
              <div key={row.label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontSize: 14,
              }}>
                <span style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                <span style={{ color: '#f1f5f9', fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Account info */}
        <div className="glass-card animate-fade-up-delay-4" style={{ padding: '28px 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <UserIcon size={18} style={{ color: 'var(--text-secondary)' }} />
            <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>Account details</h3>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0 40px',
          }}>
            {[
              { label: 'Full name', value: name },
              { label: 'Email address', value: email },
              { label: 'User ID', value: session.userId?.slice(0, 16) + '…' },
            ].map((row) => (
              <div key={row.label} style={{
                padding: '14px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {row.label}
                </div>
                <div style={{ fontSize: 14, color: '#f1f5f9', fontWeight: 500, fontFamily: row.label === 'User ID' ? 'monospace' : 'inherit' }}>
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  )
}
