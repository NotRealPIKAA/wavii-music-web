'use client'
import Link from 'next/link'
import { useEffect } from 'react'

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

const VALUES = [
  { icon: '🎵', title: 'Music First', desc: 'Every decision we make is centered around delivering the best possible music experience for Discord communities.' },
  { icon: '⚡', title: 'Performance', desc: 'We obsess over latency, uptime, and reliability. 99.9% uptime backed by redundant infrastructure across multiple regions.' },
  { icon: '🛠️', title: 'Simplicity', desc: 'Powerful features that are easy to use. Set up in 60 seconds, no configuration required to get started.' },
  { icon: '💜', title: 'Community', desc: 'Built by music lovers for music lovers. Every feature request and bug report is read and considered by our team.' },
]

export default function AboutPage() {
  useReveal()
  return (
    <>
      {/* Hero */}
      <section className="sec" style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
        <div className="dots" />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,.08) 0%,transparent 70%)', top: '-10%', right: '-8%', pointerEvents: 'none', animation: 'gp 9s ease-in-out infinite' }} />
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,7vw,90px)', alignItems: 'center' }} id="about-grid">
            {/* Text */}
            <div>
              <div className="badge rv"><span className="bd" />about_us</div>
              <h1 className="ph rv">The Story of <span className="gr">Wavii</span><span className="cur">_</span></h1>
              <div className="rv" style={{ fontFamily: 'var(--mono)', fontSize: '.88rem', color: 'var(--mu3)', lineHeight: 1.9, marginBottom: 20 }}>
                <span style={{ color: 'var(--a3)' }}>{'>'}</span> Wavii Music started as a simple personal project — a bot that could play music reliably without constantly crashing or going offline.<br /><br />
                <span style={{ color: 'var(--a3)' }}>{'>'}</span> What began in a single server quickly grew as friends shared it with their communities. Today, Wavii powers music in <strong style={{ color: 'var(--text)' }}>50,000+ Discord servers</strong> worldwide.
              </div>
              <div className="rv" style={{ borderLeft: '3px solid var(--a)', padding: '12px 18px', background: 'var(--ga)', borderRadius: '0 8px 8px 0', fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--mu3)', marginBottom: 24, lineHeight: 1.65 }}>
                "Music is not just a feature — it's the heartbeat of a community."
              </div>
              <ul className="rv" style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 24 }}>
                {['Multi-platform streaming from 10+ sources','Real-time audio filters with instant effect','24/7 voice mode that never drops'].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--border)', fontSize: '.9rem', color: 'var(--text)', fontWeight: 500 }}>
                    <div style={{ width: 28, height: 28, minWidth: 28, borderRadius: '50%', background: 'linear-gradient(135deg,var(--a),var(--p))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 12px rgba(124,58,237,.4)' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#fff"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/commands" className="rv btn-p" style={{ display: 'inline-flex' }}>
                Explore Commands →
              </Link>
            </div>
            {/* Visual */}
            <div className="rv" style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: '100%', maxWidth: 360, aspectRatio: '1', borderRadius: 20, background: 'linear-gradient(135deg,rgba(124,58,237,.12),rgba(219,39,119,.06))', border: '1px solid rgba(124,58,237,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 40% 40%,rgba(124,58,237,.1),transparent 60%),radial-gradient(circle at 70% 70%,rgba(219,39,119,.08),transparent 60%)' }} />
                <span style={{ fontSize: 'clamp(4rem,8vw,6.5rem)', position: 'relative', zIndex: 1 }}>🎵</span>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){#about-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* Values */}
      <section className="sec" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="wrap">
          <div className="badge rv"><span className="bd" />our_values</div>
          <h2 className="ph rv">What We <span className="gr">Stand For</span><span className="cur">_</span></h2>
          <p className="pd rv" style={{ marginBottom: 48 }}>The principles that guide every decision we make.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
            {VALUES.map((v, i) => (
              <div key={v.title} className="rv" style={{ transitionDelay: `${i*60}ms`, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '26px 22px', transition: 'all .3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border2)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 16 }}>{v.icon}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '.85rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>
                  <span style={{ color: 'var(--a3)' }}>{'> '}</span>{v.title}
                </div>
                <p style={{ fontSize: '.8rem', color: 'var(--mu2)', lineHeight: 1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="sec" style={{ background: 'var(--bg)' }}>
        <div className="wrap">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,6vw,80px)' }} id="tech-grid">
            <div>
              <div className="badge rv"><span className="bd" />built_with</div>
              <h2 className="ph rv">The <span className="gr">Technology</span><span className="cur">_</span></h2>
              <p className="pd rv" style={{ marginBottom: 28 }}>Wavii is built on industry-proven audio streaming infrastructure to deliver reliable, low-latency music.</p>
              {[
                { name: 'Lavalink', desc: 'High-performance audio node cluster for Discord', color: 'var(--a3)' },
                { name: 'Discord.js', desc: 'Official Discord API library for Node.js', color: 'var(--p3)' },
                { name: 'Node.js', desc: 'Fast JavaScript runtime for server-side logic', color: 'var(--c3)' },
                { name: 'Riffy.js', desc: 'Distributed nodes for global low latency', color: '#fbbf24' },
              ].map((t, i) => (
                <div key={t.name} className="rv" style={{ transitionDelay: `${i*55}ms`, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: t.color, boxShadow: `0 0 8px ${t.color}`, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '.85rem', fontWeight: 700, color: 'var(--text)' }}>{t.name}</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '.72rem', color: 'var(--mu2)' }}>{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div className="badge rv"><span className="bd" />by_the_numbers</div>
              <h2 className="ph rv">Wavii in <span className="gr">Numbers</span><span className="cur">_</span></h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 28 }}>
                {[
                  { n: '1K+', label: 'Servers' },
                  { n: '2M+', label: 'Songs Played' },
                  { n: '99.9%', label: 'Uptime' },
                  { n: '43', label: 'Commands' },
                  { n: '10+', label: 'Music Sources' },
                  { n: '8', label: 'Audio Filters' },
                  { n: '<50ms', label: 'Avg Response' },
                  { n: '3', label: 'Premium Tiers' },
                ].map((s, i) => (
                  <div key={s.label} className="rv" style={{ transitionDelay: `${i*45}ms`, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '1.5rem', fontWeight: 700, background: 'linear-gradient(135deg,var(--a3),var(--p3))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.n}</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--mu2)', marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){#tech-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </>
  )
}
