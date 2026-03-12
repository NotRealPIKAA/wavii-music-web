'use client'
import Link from 'next/link'
import Image from 'next/image'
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
              <div style={{
                width: '100%',
                maxWidth: 360,
                aspectRatio: '1',
                borderRadius: 20,
                background: 'linear-gradient(135deg,rgba(124,58,237,.12),rgba(219,39,119,.06))',
                border: '1px solid rgba(124,58,237,.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>

                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(circle at 40% 40%,rgba(124,58,237,.12),transparent 60%),radial-gradient(circle at 70% 70%,rgba(219,39,119,.1),transparent 60%)'
                }} />

                <div style={{ position: 'relative', width: 170, height: 170 }}>

                  <div style={{
                    position: 'absolute',
                    inset: -6,
                    borderRadius: '50%',
                    padding: 3,
                    background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                    animation: 'ring-spin 6s linear infinite',
                    boxShadow: '0 0 25px rgba(0,180,240,.55)'
                  }} />

                  <div style={{
                    width: 170,
                    height: 170,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <Image
                      src="/wavii-logo.png"
                      alt="Wavii"
                      width={170}
                      height={170}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>

        <style>{`@media(max-width:900px){#about-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </>
  )
}