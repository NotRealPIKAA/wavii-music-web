'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i * 50); obs.unobserve(e.target) } })
    }, { threshold: 0.08 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

const FAQS = [
  { q: 'How do I add Wavii to my Discord server?', a: 'Click "Add to Discord" at the top of the page and authorize Wavii with the required permissions. It takes under 60 seconds. Once added, type .help to see all available commands.' },
  { q: 'What is the default command prefix?', a: 'The default prefix is . (dot). For example: .play, .skip, .queue. Premium users can change this with the .setprefix command.' },
  { q: 'Does Wavii support Spotify?', a: 'Spotify is available on Pro and Server plans. Simply paste any Spotify track, album or playlist URL into .play and Wavii queues everything automatically at full quality.' },
  { q: 'How do I use audio filters like bassboost?', a: 'While music is playing, type: .bassboost, .nightcore, .8d, .lofi, .vaporwave, .karaoke, or .rotation. Use .reset to clear all active filters.' },
  { q: 'Why does Wavii keep disconnecting from voice channels?', a: 'By default Wavii leaves after the queue ends or when left alone for 2 minutes. Upgrade to Pro and use .247 to keep Wavii in your voice channel 24/7 permanently.' },
  { q: 'How do I create and save playlists?', a: 'Use .create-playlist to create one, .save-playlist to save the current queue, .add2pl to add songs, and .load-playlist to play it back at any time.' },
  { q: 'How do I get lyrics for the current song?', a: 'Use the .lyrics command while a song is playing. This is a Premium feature available on Pro and Server plans.' },
  { q: 'Can I change the volume?', a: 'Yes! Use .volume followed by a number from 0 to 200. For example .volume 80 sets volume to 80%. Default is 100%.' },
  { q: 'How do I loop a song or the queue?', a: 'Use .loop to toggle between modes: Off → Single Track → Full Queue → Off. The current mode is always shown in the .nowplaying embed.' },
  { q: 'What music sources does Wavii support?', a: 'YouTube, YouTube Music, Spotify (Premium), SoundCloud, Apple Music (Premium), Deezer (Premium), Twitch, Bandcamp, Vimeo, and HTTP direct links.' },
  { q: 'Is there a web dashboard?', a: 'Yes — Pro and Server subscribers get a real-time web dashboard to control the queue, view listening stats, configure server settings and manage playlists.' },
  { q: 'Can I get a refund for Premium?', a: 'We offer a 7-day refund for new subscriptions. Contact our support server within 7 days of purchase and we will process your refund promptly.' },
  { q: 'Does Wavii require any bot permissions?', a: 'Wavii needs Connect, Speak, and View Channel permissions in voice channels, plus Send Messages and Embed Links in text channels. Administrator is not required.' },
]

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="rv" style={{ background: 'var(--card)', border: `1px solid ${open ? 'rgba(0,180,240,.3)' : 'var(--border)'}`, borderRadius: 10, overflow: 'hidden', transition: 'border-color .25s' }}>
      <div onClick={onToggle} style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', userSelect: 'none' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={open ? 'var(--a3)' : 'var(--mu2)'} strokeWidth="2" style={{ flexShrink: 0, transition: 'stroke .25s' }}>
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span style={{ fontFamily: 'var(--mono)', fontSize: '.84rem', color: 'var(--text)', flex: 1, fontWeight: open ? 600 : 400 }}>{q}</span>
        <span style={{ color: open ? 'var(--a3)' : 'var(--mu2)', fontSize: '1rem', flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .3s,color .25s', display: 'inline-block' }}>&#8964;</span>
      </div>
      <div style={{ maxHeight: open ? 300 : 0, overflow: 'hidden', transition: 'max-height .35s ease', padding: open ? '0 20px 18px' : '0 20px' }}>
        <p style={{ fontSize: '.84rem', color: 'var(--mu3)', lineHeight: 1.75, fontFamily: 'var(--mono)' }}>{a}</p>
      </div>
    </div>
  )
}

export default function FaqPage() {
  useReveal()
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const [search, setSearch] = useState('')
  const filtered = FAQS.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()))

  return (
    <section className="sec">
      <div className="wrap">
        {/* Header with small logo ring */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          {/* Mini logo ring */}
          <div className="rv" style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{ position: 'relative', width: 96, height: 96 }}>
              <div style={{ position: 'absolute', inset: -3, borderRadius: '50%', padding: 2, background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', animation: 'ring-spin 5s linear infinite', boxShadow: '0 0 18px rgba(0,180,240,.45)' }} />
              <div style={{ width: 96, height: 96, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 1, animation: 'logo-float 4s ease-in-out infinite' }}>
                <Image src="/wavii-logo.png" alt="Wavii" width={96} height={96} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              </div>
            </div>
          </div>
          <div className="badge rv" style={{ display: 'inline-flex' }}><span className="bd" />knowledge_base</div>
          <h1 className="ph rv" style={{ textAlign: 'center', fontSize: 'clamp(2rem,5vw,3.2rem)' }}>
            Frequently <span className="gr">Asked</span><span className="cur">_</span>
          </h1>
          <p className="pd rv" style={{ textAlign: 'center', margin: '12px auto' }}>Everything you need to know about Wavii Music.</p>
        </div>

        {/* Search */}
        <div className="rv" style={{ maxWidth: 540, margin: '0 auto 44px', position: 'relative' }}>
          <svg style={{ position: 'absolute', left: 15, top: '50%', transform: 'translateY(-50%)', color: 'var(--mu2)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search questions..."
            style={{ width: '100%', padding: '13px 18px 13px 46px', background: 'var(--card)', border: '1px solid var(--border2)', borderRadius: 10, color: 'var(--text)', fontFamily: 'var(--mono)', fontSize: '.8rem', outline: 'none', transition: 'border-color .22s' }}
            onFocus={e => (e.currentTarget.style.borderColor = 'rgba(0,180,240,.4)')}
            onBlur={e => (e.currentTarget.style.borderColor = 'var(--border2)')} />
          {search && <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--mu2)', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '.75rem' }}>✕</button>}
        </div>

        {search && <p style={{ textAlign: 'center', fontFamily: 'var(--mono)', fontSize: '.74rem', color: 'var(--mu2)', marginBottom: 20 }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"</p>}

        <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.length === 0
            ? <div style={{ textAlign: 'center', padding: '40px 20px', fontFamily: 'var(--mono)', color: 'var(--mu2)' }}>No results for "{search}". <button onClick={() => setSearch('')} style={{ color: 'var(--a3)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--mono)' }}>Clear</button></div>
            : filtered.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} open={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />)
          }
        </div>

        {/* Still have questions CTA with logo */}
        <div className="rv" style={{ marginTop: 60, textAlign: 'center', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 'clamp(28px,4vw,44px)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <div style={{ position: 'relative', width: 58, height: 58 }}>
              <div style={{ position: 'absolute', inset: -2, borderRadius: '50%', padding: 1.5, background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', animation: 'ring-spin 4s linear infinite', boxShadow: '0 0 14px rgba(0,180,240,.4)' }} />
              <div style={{ width: 58, height: 58, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 1 }}>
                <Image src="/wavii-logo.png" alt="Wavii" width={58} height={58} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
          <h3 style={{ fontFamily: 'var(--mono)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Still have questions?</h3>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--mu3)', marginBottom: 20, lineHeight: 1.65 }}>Our support team is active in Discord. Join the server and ask in #support.</p>
          <a href="#" className="btn-p" style={{ display: 'inline-flex' }}>Join Support Server</a>
        </div>
      </div>
    </section>
  )
}
