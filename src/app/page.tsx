import Link from 'next/link'
import { ShieldIcon, ArrowRightIcon, LockIcon, ZapIcon, GlobeIcon, KeyIcon } from '@/components/icons'

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── Nav ── */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 40px', borderBottom: '1px solid rgba(255,255,255,0.05)',
        backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(2,4,9,0.8)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="logo-mark logo-pulse" style={{ width: 36, height: 36, borderRadius: 10 }}>
            <ShieldIcon size={18} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.02em', color: '#f1f5f9' }}>
            Gate<span className="gradient-text">keeper</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link href="/auth/login" className="btn-ghost" style={{ padding: '9px 20px', fontSize: 14 }}>
            Log In
          </Link>
          <Link href="/auth/register" className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            Sign Up
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '80px 24px 60px',
        textAlign: 'center',
      }}>

        <div className="badge animate-fade-up" style={{ marginBottom: 32 }}>
          <ShieldIcon size={12} />
          Secure by design. Uncompromising by default.
        </div>

        <h1 className="animate-fade-up-delay-1" style={{
          fontSize: 'clamp(48px, 8vw, 88px)',
          fontWeight: 900,
          letterSpacing: '-0.04em',
          lineHeight: 1.0,
          maxWidth: 900,
          marginBottom: 24,
        }}>
          <span className="gradient-text-white">Build the door</span>
          <br />
          <span className="gradient-text">that decides</span>
          <br />
          <span className="gradient-text-white">who gets in.</span>
        </h1>

        <p className="animate-fade-up-delay-2" style={{
          fontSize: 18, color: 'var(--text-secondary)',
          maxWidth: 560, lineHeight: 1.7,
          marginBottom: 48,
        }}>
          Every product that matters has a door. Building it wrong is how
          strangers end up reading your users' data at three in the morning.
          The good ones treat auth like the most important code in the app.
        </p>

        <div className="animate-fade-up-delay-3" style={{
          display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center',
          marginBottom: 80,
        }}>
          <Link href="/auth/register" className="btn-primary" style={{ padding: '14px 32px', fontSize: 16 }}>
            Create your account
            <ArrowRightIcon size={18} />
          </Link>
          <Link href="/auth/login" className="btn-ghost" style={{ padding: '14px 32px', fontSize: 16 }}>
            <LockIcon size={18} />
            Sign in
          </Link>
        </div>

        {/* ── Feature Cards ── */}
        <div className="animate-fade-up-delay-4" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16, maxWidth: 900, width: '100%',
        }}>
          {[
            {
              icon: <LockIcon size={22} />,
              title: 'bcrypt hashing',
              desc: 'Passwords hashed with cost factor 12. Never stored in plain text.',
              color: '#3b82f6',
            },
            {
              icon: <KeyIcon size={22} />,
              title: 'HTTP-only cookies',
              desc: 'Sessions sealed with iron-session — invisible to JavaScript.',
              color: '#8b5cf6',
            },
            {
              icon: <ZapIcon size={22} />,
              title: 'Server validation',
              desc: 'Zod schemas run server-side. Client tricks don\'t get a pass.',
              color: '#06b6d4',
            },
            {
              icon: <GlobeIcon size={22} />,
              title: 'Protected routes',
              desc: 'Middleware guards every private route before the page renders.',
              color: '#f59e0b',
            },
          ].map((f) => (
            <div key={f.title} className="glass-card" style={{ padding: '24px', textAlign: 'left' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${f.color}18`,
                border: `1px solid ${f.color}30`,
                color: f.color,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8, color: '#f1f5f9' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        textAlign: 'center', padding: '24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        color: 'var(--text-muted)', fontSize: 13,
      }}>
        The Gatekeeper — Built with Next.js, Prisma, bcrypt &amp; iron-session
      </footer>
    </main>
  )
}
