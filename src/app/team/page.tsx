'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i * 50); obs.unobserve(e.target) }
      })
    }, { threshold: 0.05 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function PageLogo() {
  return (
    <div style={{ position: 'relative', width: 90, height: 90, margin: '0 auto 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%', padding: 2.5,
        background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#38d0ff,#00b4f0)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor', maskComposite: 'exclude',
        animation: 'ring-spin 5s linear infinite',
        boxShadow: '0 0 22px rgba(0,180,240,.55),0 0 44px rgba(0,229,255,.2)'
      }} />
      <div style={{ position: 'absolute', inset: 7, borderRadius: '50%', border: '1px dashed rgba(0,180,240,.3)', animation: 'ring-spin2 9s linear infinite' }} />
      <div style={{ width: 66, height: 66, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 1, animation: 'logo-float 4s ease-in-out infinite' }}>
        <Image src="/wavii-logo.png" alt="Wavii" width={66} height={66} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} priority />
      </div>
    </div>
  )
}

/* ── Discord avatar fetcher ─────────────────────────────────────────────────
   Discord's CDN serves avatars at:
   https://cdn.discordapp.com/avatars/{user_id}/{avatar_hash}.png?size=128
   We use the Lanyard API (free, no auth) to resolve user_id → avatar hash.
   Fallback: Discord's default avatar at
   https://cdn.discordapp.com/embed/avatars/{discriminator % 5}.png
   ────────────────────────────────────────────────────────────────────────── */
function useDiscordAvatar(userId: string) {
  const [url, setUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!userId || userId.startsWith('000000')) {
      // placeholder IDs — skip fetch, show initials
      setLoading(false)
      return
    }
    let cancelled = false
    async function fetchAvatar() {
      try {
        // Lanyard is a free Discord presence / user lookup API — no token needed
        const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`)
        if (!res.ok) throw new Error('lanyard fail')
        const json = await res.json()
        const data = json.data?.discord_user
        if (data?.avatar) {
          const ext = data.avatar.startsWith('a_') ? 'gif' : 'png'
          if (!cancelled) setUrl(`https://cdn.discordapp.com/avatars/${userId}/${data.avatar}.${ext}?size=128`)
        } else {
          // Default Discord avatar (based on discriminator or id)
          const idx = (Number(BigInt(userId) >> BigInt(22)) % 6)
          if (!cancelled) setUrl(`https://cdn.discordapp.com/embed/avatars/${idx % 5}.png`)
        }
      } catch {
        // Fallback: default Discord avatar
        const idx = (Number(BigInt(userId) >> BigInt(22)) % 6)
        if (!cancelled) setUrl(`https://cdn.discordapp.com/embed/avatars/${idx % 5}.png`)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchAvatar()
    return () => { cancelled = true }
  }, [userId])

  return { url, loading }
}

/* ── Avatar component ─────────────────────────────────────────────────────── */
function Avatar({ name, discordId, size = 48 }: { name: string; discordId: string; size?: number }) {
  const { url, loading } = useDiscordAvatar(discordId)
  const initials = name.replace(/[^a-zA-Z]/g, '').slice(0, 2).toUpperCase() || '??'
  const COLORS = ['#00b4f0','#00e5ff','#6366f1','#4ade80','#fbbf24','#f472b6','#a5b4fc']
  const tint = COLORS[name.charCodeAt(0) % COLORS.length]

  return (
    <div style={{
      width: size, height: size, minWidth: size, borderRadius: '50%',
      overflow: 'hidden', flexShrink: 0, position: 'relative',
      border: `2px solid rgba(0,180,240,.25)`,
      background: loading ? `${tint}18` : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Initials fallback (visible when loading or no avatar) */}
      {(!url || loading) && (
        <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: size * .32, color: tint, position: 'absolute', zIndex: 1 }}>
          {loading ? '…' : initials}
        </span>
      )}
      {/* Real Discord avatar — mounted immediately, fades in when loaded */}
      {url && (
        <img
          src={url}
          alt={name}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            position: 'absolute', inset: 0,
            opacity: loading ? 0 : 1,
            transition: 'opacity .3s',
          }}
          onLoad={e => { (e.target as HTMLImageElement).style.opacity = '1' }}
          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
      )}
    </div>
  )
}

/* ── Types ─────────────────────────────────────────────────────────────────── */
type Member  = { name: string; handle: string; discordId: string }
type Section = { label: string; role: string; badgeColor: string; badgeBg: string; badgeBorder: string; members: Member[] }

/* ── Team data ─────────────────────────────────────────────────────────────── */
const SECTIONS: Section[] = [
  {
    label: 'Developer(s)',
    role: 'DEVELOPER',
    badgeColor: '#00b4f0',
    badgeBg: 'rgba(0,180,240,.12)',
    badgeBorder: 'rgba(0,180,240,.3)',
    members: [
      { name: 'NotRealPIKAA !!', handle: '@not.realpikaa', discordId: '1226836499002167326' },
      { name: '! Avelina',        handle: '@velorani',      discordId: '920938695060774922'  },
    ],
  },
  {
    label: 'Website Developer(s)',
    role: 'WEBSITE DEVELOPER',
    badgeColor: '#00e5ff',
    badgeBg: 'rgba(0,229,255,.1)',
    badgeBorder: 'rgba(0,229,255,.28)',
    members: [
      { name: 'NotRealPIKAA !!', handle: '@not.realpikaa', discordId: '1226836499002167326' },
    ],
  },
  {
    label: 'Community Executive(s)',
    role: 'COMMUNITY EXECUTIVE',
    badgeColor: '#fbbf24',
    badgeBg: 'rgba(251,191,36,.1)',
    badgeBorder: 'rgba(251,191,36,.28)',
    members: [
      { name: '! Avelina',        handle: '@velorani',      discordId: '920938695060774922'  },
    ],
  },
]

/* ── Member card ───────────────────────────────────────────────────────────── */
function MemberCard({ member, role, badgeColor, badgeBg, badgeBorder }: {
  member: Member; role: string; badgeColor: string; badgeBg: string; badgeBorder: string
}) {
  return (
    <a
      href={`https://discord.com/users/${member.discordId}`}
      target="_blank" rel="noopener noreferrer"
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 14,
        background: '#0c1120', border: '1px solid #182038',
        borderRadius: 8, padding: '16px 18px',
        textDecoration: 'none', transition: 'border-color .22s, background .22s',
        cursor: 'pointer', flex: '1 1 0', minWidth: 0,
      }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = badgeBorder; el.style.background = '#0e1525' }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = '#182038'; el.style.background = '#0c1120' }}
    >
      <Avatar name={member.name} discordId={member.discordId} size={48} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '.9rem', fontWeight: 700, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {member.name}
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'rgba(0,180,240,.65)', marginBottom: 6 }}>
          {member.handle}
        </div>
        <div style={{
          display: 'inline-block', fontFamily: 'var(--mono)', fontSize: '.58rem',
          fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase',
          padding: '3px 8px', borderRadius: 4,
          background: badgeBg, color: badgeColor, border: `1px solid ${badgeBorder}`,
          alignSelf: 'flex-start',
        }}>
          {role}
        </div>
      </div>
    </a>
  )
}

/* ── Page ───────────────────────────────────────────────────────────────────── */
export default function TeamPage() {
  useReveal()
  return (
    <section style={{ background: 'var(--bg)', minHeight: '100vh', padding: 'clamp(60px,8vw,100px) clamp(16px,6vw,80px)' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <PageLogo />
          <h1 style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 14, letterSpacing: '-.01em' }}>
            Our Team
          </h1>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.85rem', color: 'var(--mu3)', lineHeight: 1.7, maxWidth: 480, margin: '0 auto' }}>
            Meet the developers, contributors, and community<br />leaders who build and maintain Wavii.
          </p>
        </div>

        {/* Quote */}
        <div style={{
          background: 'rgba(0,180,240,.04)',
          border: '1px solid rgba(0,180,240,.1)', borderLeft: '3px solid var(--a)',
          borderRadius: '0 8px 8px 0', padding: '18px 24px', marginBottom: 52,
        }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--mu3)', fontStyle: 'italic', lineHeight: 1.75 }}>
            Wavii is an open effort driven by a passionate team. Each member plays a critical role in delivering a seamless, reliable music experience for thousands of Discord servers.
          </p>
        </div>

        {/* Role sections */}
        {SECTIONS.map(sec => (
          <div key={sec.label} style={{ marginBottom: 52 }}>
            <div style={{ marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'var(--mono)', fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>
                {sec.label}
              </h2>
              <div style={{ height: 1, background: 'rgba(255,255,255,.07)' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }} className="team-row">
              {sec.members.map(m => (
                <MemberCard
                  key={m.discordId + m.name}
                  member={m}
                  role={sec.role}
                  badgeColor={sec.badgeColor}
                  badgeBg={sec.badgeBg}
                  badgeBorder={sec.badgeBorder}
                />
              ))}
            </div>
          </div>
        ))}

        {/* CTA */}
        <div style={{ marginTop: 20, textAlign: 'center', background: '#0c1120', border: '1px solid #182038', borderRadius: 12, padding: 'clamp(28px,4vw,44px)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <div style={{ position: 'relative', width: 56, height: 56 }}>
              <div style={{
                position: 'absolute', inset: -2, borderRadius: '50%', padding: 2,
                background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor', maskComposite: 'exclude',
                animation: 'ring-spin 4s linear infinite', boxShadow: '0 0 14px rgba(0,180,240,.4)',
              }} />
              <div style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
                <Image src="/wavii-logo.png" alt="Wavii" width={56} height={56} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
          <h3 style={{ fontFamily: 'var(--mono)', fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
            Want to contribute?
          </h3>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--mu3)', marginBottom: 22, lineHeight: 1.65 }}>
            We're always looking for passionate developers and community managers.<br />
            Join our Discord and introduce yourself in #contributions.
          </p>
          <a
            href="https://discord.com/oauth2/authorize?client_id=1424815202226016446&permissions=2184301184&integration_type=0&scope=bot"
            target="_blank" rel="noopener noreferrer"
            className="btn-p" style={{ display: 'inline-flex', textDecoration: 'none' }}>
            Join the Community
          </a>
        </div>
      </div>

      <style>{`@media(max-width:640px){.team-row{grid-template-columns:1fr!important;}}`}</style>
    </section>
  )
}
