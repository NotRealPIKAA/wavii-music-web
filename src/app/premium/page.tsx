'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i * 60); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

const PLANS = [
  { tier: 'FREE', price: '$0', sub: '/month', billing: 'Forever free · No credit card', popular: false, btnLabel: 'Get Started Free', btnClass: 'btn-o',
    feats: [[true,'Basic music playback'],[true,'YouTube & SoundCloud'],[true,'Queue up to 50 songs'],[true,'Basic filters (.8d, .reset)'],[false,'Spotify / Apple Music'],[false,'24/7 mode (.247)'],[false,'.lyrics command'],[false,'Personal playlists']] },
  { tier: 'PRO', price: '$4.99', sub: '/month', billing: 'Billed monthly · Cancel anytime', popular: true, btnLabel: 'Upgrade to Pro', btnClass: 'btn-p',
    feats: [[true,'Everything in Free'],[true,'Spotify, Apple Music, Deezer'],[true,'Unlimited song queue'],[true,'All 8 audio filters'],[true,'24/7 voice mode (.247)'],[true,'.lyrics command'],[true,'.setprefix & .engine'],[true,'Personal playlists (25 max)']] },
  { tier: 'SERVER', price: '$9.99', sub: '/month', billing: 'Per server · All members benefit', popular: false, btnLabel: 'Get Server Plan', btnClass: 'btn-o',
    feats: [[true,'Everything in Pro'],[true,'Server-wide premium perks'],[true,'Analytics dashboard'],[true,'Priority 24/7 support'],[true,'Custom bot prefix'],[true,'Early feature access'],[true,'API access'],[true,'Unlimited playlists']] },
]

const COMP = [
  { feature: 'Music Playback', free: true, pro: true, server: true },
  { feature: 'YouTube & SoundCloud', free: true, pro: true, server: true },
  { feature: 'Spotify / Apple Music', free: false, pro: true, server: true },
  { feature: '24/7 Mode (.247)', free: false, pro: true, server: true },
  { feature: '.lyrics Command', free: false, pro: true, server: true },
  { feature: '.setprefix & .engine', free: false, pro: true, server: true },
  { feature: 'All 8 Audio Filters', free: false, pro: true, server: true },
  { feature: 'Unlimited Queue', free: false, pro: true, server: true },
  { feature: 'Server-Wide Premium', free: false, pro: false, server: true },
  { feature: 'Analytics Dashboard', free: false, pro: false, server: true },
  { feature: 'API Access', free: false, pro: false, server: true },
]

export default function PremiumPage() {
  useReveal()
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')
  return (
    <section className="sec">
      <div className="wrap">
        {/* Header with logo ring */}
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="rv" style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{ position: 'relative', width: 100, height: 100 }}>
              <div style={{ position: 'absolute', inset: -3, borderRadius: '50%', padding: 2, background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#38d0ff,#00b4f0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', animation: 'ring-spin 5s linear infinite', boxShadow: '0 0 22px rgba(0,180,240,.5),0 0 44px rgba(0,229,255,.2)' }} />
              <div style={{ position: 'absolute', inset: 9, borderRadius: '50%', border: '1px dashed rgba(0,180,240,.3)', animation: 'ring-spin2 9s linear infinite' }} />
              <div style={{ width: 100, height: 100, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 1, animation: 'logo-float 4s ease-in-out infinite' }}>
                <Image src="/wavii-logo.png" alt="Wavii" width={100} height={100} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              </div>
            </div>
          </div>
          <div className="badge rv" style={{ display: 'inline-flex' }}><span className="bd" />upgrade_plan</div>
          <h1 className="ph rv" style={{ textAlign: 'center', fontSize: 'clamp(2rem,5vw,3.4rem)' }}>
            Unlock <span className="gr">Premium</span><span className="cur">_</span>
          </h1>
          <p className="pd rv" style={{ textAlign: 'center', margin: '12px auto 28px' }}>Supercharge your server's music experience with advanced features.</p>
          {/* Billing toggle */}
          <div className="rv" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 100, padding: '6px 8px' }}>
            {(['monthly', 'yearly'] as const).map(b => (
              <button key={b} onClick={() => setBilling(b)} style={{ padding: '7px 20px', borderRadius: 100, border: 'none', cursor: 'pointer', background: billing === b ? 'linear-gradient(135deg,var(--a),var(--c))' : 'transparent', color: billing === b ? '#fff' : 'var(--mu2)', fontFamily: 'var(--mono)', fontSize: '.72rem', fontWeight: 700, transition: 'all .25s', letterSpacing: '.04em' }}>
                {b.charAt(0).toUpperCase() + b.slice(1)}
                {b === 'yearly' && <span style={{ marginLeft: 6, background: 'rgba(74,222,128,.15)', color: '#4ade80', padding: '1px 6px', borderRadius: 4, fontSize: '.62rem' }}>-20%</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Plans */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20, alignItems: 'start', marginBottom: 80 }}>
          {PLANS.map((plan, i) => (
            <div key={plan.tier} className="rv" style={{ transitionDelay: `${i * 70}ms`, background: plan.popular ? 'linear-gradient(160deg,rgba(0,180,240,.09),var(--card))' : 'var(--card)', border: plan.popular ? '1px solid rgba(0,180,240,.4)' : '1px solid var(--border)', borderRadius: 14, padding: 'clamp(22px,3.5vw,32px)', position: 'relative', overflow: 'hidden', boxShadow: plan.popular ? '0 0 40px rgba(0,180,240,.1)' : 'none', transition: 'all .3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = '' }}>
              {plan.popular && (
                <div style={{ position: 'absolute', top: 16, right: 16, background: 'linear-gradient(135deg,var(--a),var(--c))', color: '#fff', fontFamily: 'var(--mono)', fontSize: '.58rem', fontWeight: 700, letterSpacing: '.1em', padding: '4px 10px', borderRadius: 4 }}>MOST POPULAR</div>
              )}
              <div style={{ fontFamily: 'var(--mono)', fontSize: '.68rem', color: 'var(--a3)', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 8 }}>{plan.tier}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '2.4rem', fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
                {billing === 'yearly' && plan.price !== '$0' ? `$${(parseFloat(plan.price.slice(1)) * 0.8).toFixed(2)}` : plan.price}
                <span style={{ fontSize: '.85rem', color: 'var(--mu2)', fontWeight: 400 }}>{plan.sub}</span>
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--mu2)', marginBottom: 22 }}>{plan.billing}</div>
              <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                {plan.feats.map(([ok, text]) => (
                  <li key={text as string} style={{ fontSize: '.83rem', color: ok ? 'var(--text)' : 'var(--mu2)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: ok ? 'var(--a3)' : 'var(--mu)', fontSize: '.75rem', flexShrink: 0 }}>{ok ? '✓' : '✗'}</span>
                    {text as string}
                  </li>
                ))}
              </ul>
              <Link href="#" className={plan.btnClass} style={{ display: 'block', textAlign: 'center', justifyContent: 'center', width: '100%', boxSizing: 'border-box' }}>
                {plan.btnLabel}
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="rv">
          <h2 style={{ fontFamily: 'var(--mono)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>Full Feature Comparison</h2>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border2)' }}>
                  <th style={{ fontFamily: 'var(--mono)', fontSize: '.74rem', color: 'var(--mu3)', padding: '14px 20px', textAlign: 'left', fontWeight: 400 }}>FEATURE</th>
                  {['FREE', 'PRO', 'SERVER'].map(h => (
                    <th key={h} style={{ fontFamily: 'var(--mono)', fontSize: '.74rem', color: h === 'PRO' ? 'var(--a3)' : 'var(--mu3)', padding: '14px 20px', textAlign: 'center', fontWeight: h === 'PRO' ? 700 : 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMP.map((row, i) => (
                  <tr key={row.feature} style={{ borderBottom: i < COMP.length - 1 ? '1px solid var(--border)' : 'none' }}>
                    <td style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--text)', padding: '13px 20px' }}>{row.feature}</td>
                    {([row.free, row.pro, row.server] as boolean[]).map((ok, j) => (
                      <td key={j} style={{ textAlign: 'center', padding: '13px 20px', color: ok ? '#4ade80' : 'var(--mu)', fontSize: '.85rem' }}>{ok ? '✓' : '✗'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginTop: 40, textAlign: 'center' }}>
          <p className="rv" style={{ fontFamily: 'var(--mono)', fontSize: '.85rem', color: 'var(--mu3)' }}>
            Questions? Check our <Link href="/faq" style={{ color: 'var(--a3)', textDecoration: 'none' }}>FAQ</Link> or join our <a href="#" style={{ color: 'var(--c)', textDecoration: 'none' }}>Support Server</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
