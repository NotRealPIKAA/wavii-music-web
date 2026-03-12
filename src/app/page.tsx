'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'

const INVITE = 'https://discord.com/oauth2/authorize?client_id=1424815202226016446&permissions=2184301184&integration_type=0&scope=bot'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i * 60); obs.unobserve(e.target) } })
    }, { threshold: .1 })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      let s = 0; const step = target / 55
      const t = setInterval(() => { s += step; if (s >= target) { s = target; clearInterval(t) } setVal(Math.floor(s)) }, 28)
      obs.unobserve(el)
    }, { threshold: .5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])
  const d = target >= 1e6 ? (val / 1e6).toFixed(1) + 'M' : target >= 1e3 ? Math.floor(val / 1e3) + 'K' : val
  return (
    <div ref={ref} style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 700, background: 'linear-gradient(135deg,var(--a3),var(--c))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
      {d}{suffix}
    </div>
  )
}

function LogoRing({ size = 220 }: { size?: number }) {
  const pad = 22, total = size + pad * 2
  return (
    <div style={{ position: 'relative', width: total, height: total, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: -30, borderRadius: '50%', background: 'radial-gradient(circle,rgba(0,180,240,.18) 0%,transparent 70%)', animation: 'gp 4s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', padding: 2.5, background: 'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#38d0ff,#00b4f0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude', animation: 'ring-spin 5s linear infinite', boxShadow: '0 0 30px rgba(0,180,240,.5),0 0 60px rgba(0,229,255,.2)' }} />
      <div style={{ position: 'absolute', inset: 8, borderRadius: '50%', border: '1.5px dashed rgba(0,180,240,.3)', animation: 'ring-spin2 10s linear infinite' }} />
      {[{ s: 8, col: 'var(--a3)', sh: '0 0 10px var(--a3)', sp: '5s', dl: '0s' }, { s: 6, col: 'var(--c)', sh: '0 0 8px var(--c)', sp: '7s', dl: '-2s' }, { s: 5, col: 'var(--p3)', sh: '0 0 7px var(--p3)', sp: '9s', dl: '-4s' }].map((d, i) => (
        <div key={i} style={{ position: 'absolute', width: total, height: total, borderRadius: '50%', animation: `ring-spin ${d.sp} linear infinite`, animationDelay: d.dl, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', width: d.s, height: d.s, borderRadius: '50%', background: d.col, boxShadow: d.sh, transform: `translate(-50%,-50%) translateY(${-(total / 2 + 1)}px)` }} />
        </div>
      ))}
      <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', position: 'relative', zIndex: 2, animation: 'logo-float 4s ease-in-out infinite', boxShadow: '0 0 40px rgba(0,180,240,.3),0 0 80px rgba(0,229,255,.12)' }}>
        <Image src="/wavii-logo.png" alt="Wavii Music" width={size} height={size} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} priority />
      </div>
    </div>
  )
}

/* ────────────────────── TERMINAL ────────────────────── */
const CATS: Record<string, { icon: string; desc: string; count: number; cmds: string[] }> = {
  Music:    { icon: '🎵', desc: 'Play, control and manage music in voice channels.', count: 14, cmds: ['.247','.autoplay','.join','.leave','.loop','.play','.queue','.search','.skip','.stop','.volume','.nowplaying','.shuffle','.seek'] },
  Playlist: { icon: '🎧', desc: 'Create, manage and load personal playlists.',        count: 9,  cmds: ['.add2pl','.create-playlist','.delete-playlist','.load-playlist','.my-playlists','.save-playlist','.playlist-info','.remove-track','.play-liked'] },
  Filter:   { icon: '🎛️', desc: 'Apply real-time audio effects to the stream.',       count: 8,  cmds: ['.8d','.bassboost','.karaoke','.lofi','.nightcore','.reset','.rotation','.vaporwave'] },
  Utility:  { icon: '⚙️', desc: 'Utility and server management commands.',             count: 9,  cmds: ['.autorole','.help','.invite','.ping','.stats','.support','.uptime','.userinfo','.welcome'] },
  Premium:  { icon: '💎', desc: 'Exclusive commands for Premium subscribers.',         count: 3,  cmds: ['.setprefix','.lyrics','.engine'] },
}
const CMD: Record<string, string> = {
  '.247':'Stay in VC 24/7. (Premium)','.autoplay':'Auto-add songs when queue ends.','.join':'Join your voice channel.','.leave':'Leave the voice channel.',
  '.loop':'Toggle loop mode.','.play':'Play a song by name or URL.','.queue':'View the song queue.','.search':'Search for a song.',
  '.skip':'Skip the current track.','.stop':'Stop playback and clear queue.','.volume':'Set volume (0-200).','.nowplaying':'Show current track.',
  '.shuffle':'Shuffle the queue.','.seek':'Jump to timestamp.',
  '.add2pl':'Add song to playlist.','.create-playlist':'Create a new playlist.','.delete-playlist':'Delete a playlist.','.load-playlist':'Load a saved playlist.',
  '.my-playlists':'View all playlists.','.save-playlist':'Save queue as playlist.','.playlist-info':'Show playlist details.','.remove-track':'Remove track from playlist.','.play-liked':'Play liked songs.',
  '.8d':'8D spatial audio.','.bassboost':'Enhance bass.','.karaoke':'Remove vocals.','.lofi':'Lo-fi filter.',
  '.nightcore':'Speed up + pitch shift.','.reset':'Clear all filters.','.rotation':'Rotating audio pan.','.vaporwave':'Vaporwave effect.',
  '.autorole':'Set auto-role.','.help':'Show all commands.','.invite':'Get invite link.','.ping':'Check bot latency.',
  '.stats':'View bot stats.','.support':'Get support server.','.uptime':'Show uptime.','.userinfo':'Show user info.','.welcome':'Configure welcome.',
  '.setprefix':'Change prefix. (Premium)','.lyrics':'Get lyrics. (Premium)','.engine':'Switch engine. (Premium)',
}

type Line = { html: string; id: number }

function Terminal() {
  const bodyRef = useRef<HTMLDivElement>(null)
  const [lines, setLines]     = useState<Line[]>([])
  const [hist, setHist]       = useState<string[]>([])
  const [hIdx, setHIdx]       = useState(-1)
  const [val, setVal]         = useState('')
  const uid                   = useRef(0)
  const booted                = useRef(false)

  const push = useCallback((html: string, delay = 0) => {
    const id = uid.current++
    setTimeout(() => {
      setLines(l => [...l, { html, id }])
      requestAnimationFrame(() => { if (bodyRef.current) bodyRef.current.scrollTop = 9999 })
    }, delay)
  }, [])

  /* Boot once – StrictMode guard */
  useEffect(() => {
    if (booted.current) return
    booted.current = true
    push(`<span style="color:var(--a);font-weight:700">$ welcome</span>`)
    push(`<span style="color:var(--mu3);padding-left:12px;display:block">Welcome to <span style="color:var(--a3)">Wavii Music</span>! Type <span style="color:var(--c)">'help'</span> to get started.</span>`, 90)
    /* auto-type 'help' */
    const outer = setTimeout(() => {
      let i = 0; const word = 'help'
      const t = setInterval(() => { setVal(v => v + word[i++]); if (i >= word.length) clearInterval(t) }, 90)
    }, 1700)
    return () => clearTimeout(outer)
  }, [push])

  const esc = (s: string) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')

  const run = useCallback((raw: string) => {
    const cmd = raw.trim(); if (!cmd) return
    setVal(''); setHIdx(-1)
    setHist(h => [...h, cmd])
    push(`<span style="color:var(--a);font-weight:700">$ </span><span style="color:var(--text)">${esc(cmd)}</span>`)

    const lo = cmd.toLowerCase()
    const np = lo.startsWith('.') ? lo.slice(1) : lo

    if (np === 'help' || np === 'menu') {
      push(`<span style="color:var(--text);font-weight:700;display:block;margin-top:4px">Wavii Music — Command Reference</span>`, 20)
      push(`<span style="color:var(--mu2);padding-left:12px;display:block;font-size:.75rem">Prefix: <span style="color:var(--a3)">.</span>  •  Type a category name to list its commands</span>`, 40)
      push(`<span style="display:block;border-top:1px solid rgba(0,180,240,.15);margin:6px 0"></span>`, 60)
      Object.entries(CATS).forEach(([name, info], i) => {
        push(`<span style="display:flex;padding-left:12px;gap:8px"><span style="color:var(--a3);font-weight:700;min-width:90px">${info.icon} ${name}</span><span style="color:var(--mu2)">${info.count} commands</span></span>`, 80 + i * 55)
      })
      push(`<span style="color:var(--mu2);padding-left:12px;display:block;margin-top:6px">Total: <span style="color:var(--a3);font-weight:700">43 commands</span></span>`, 380)
      return
    }
    const cat = Object.keys(CATS).find(k => k.toLowerCase() === np)
    if (cat) {
      const info = CATS[cat]
      push(`<span>${info.icon} <span style="color:var(--text);font-weight:700">${cat}</span> <span style="color:var(--mu2)">— ${info.desc}</span></span>`, 0)
      push(`<span style="display:block;border-top:1px solid rgba(0,180,240,.15);margin:6px 0"></span>`, 40)
      info.cmds.forEach((c, i) =>
        push(`<span style="display:block;padding-left:12px"><span style="color:var(--a3)">${esc(c)}</span><span style="color:var(--mu2)"> — ${esc(CMD[c] ?? '')}</span></span>`, 60 + i * 40))
      return
    }
    if (np === 'ping')   { push(`<span style="color:#4ade80;padding-left:12px;display:block">🏓 Latency: <span style="color:var(--a3)">${Math.floor(Math.random()*40+15)}ms</span> | API: <span style="color:var(--c)">${Math.floor(Math.random()*20+6)}ms</span></span>`); return }
    if (np === 'stats')  { push(`<span style="padding-left:12px;display:block">Servers: <span style="color:var(--a3)">50K+</span> | Songs: <span style="color:var(--a3)">2M+</span> | Uptime: <span style="color:var(--a3)">99.9%</span></span>`); return }
    if (np === 'uptime') { push(`<span style="color:var(--c);padding-left:12px;display:block">⏱ Online: ${Math.floor(Math.random()*700+100)}h ${Math.floor(Math.random()*60)}m</span>`); return }
    if (np === 'cls' || np === 'clr') { setLines([]); return }
    const dc = lo.startsWith('.') ? lo : '.' + lo
    if (CMD[dc]) { push(`<span style="padding-left:12px;display:block"><span style="color:var(--a3)">${esc(dc)}</span> — <span style="color:var(--mu3)">${esc(CMD[dc])}</span></span>`); return }
    push(`<span style="color:#f87171;padding-left:12px;display:block">Command not found: <span style="color:var(--text)">'${esc(cmd)}'</span> — try <span style="color:var(--a3)">help</span></span>`)
  }, [push])

  return (
    <div style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', background: '#02040c', border: '1px solid rgba(0,180,240,.18)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 0 0 1px rgba(0,180,240,.07),0 32px 80px rgba(0,0,0,.85),0 0 50px rgba(0,180,240,.07)', maxWidth: 540, width: '100%' }}>
      {/* Title bar */}
      <div style={{ background: '#050a14', padding: '11px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(0,180,240,.1)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />)}
        </div>
        <div style={{ flex: 1, textAlign: 'center', fontSize: '.67rem', color: 'var(--mu2)', marginLeft: -52, letterSpacing: '.05em' }}>user@wavii:~</div>
      </div>
      {/* Body */}
      <div ref={bodyRef} style={{ padding: '14px 16px 8px', minHeight: 250, maxHeight: 310, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: 'var(--border) transparent' }}>
        {lines.map(l => <div key={l.id} style={{ lineHeight: 1.8, marginBottom: 1 }} dangerouslySetInnerHTML={{ __html: l.html }} />)}
      </div>
      {/* Input */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '9px 16px', borderTop: '1px solid rgba(0,180,240,.1)', gap: 8, background: 'rgba(0,0,0,.25)' }}>
        <span style={{ color: 'var(--a)', fontWeight: 700, fontSize: '.85rem', flexShrink: 0 }}>$</span>
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') { run(val); return }
            if (e.key === 'ArrowUp') {
              e.preventDefault()
              setHist(h => {
                const ni = Math.min(hIdx + 1, h.length - 1); setHIdx(ni); setVal(h[h.length - 1 - ni] ?? ''); return h
              })
            }
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              const ni = Math.max(hIdx - 1, -1); setHIdx(ni)
              if (ni === -1) { setVal(''); return }
              setHist(h => { setVal(h[h.length - 1 - ni] ?? ''); return h })
            }
          }}
          placeholder="type a command..."
          autoComplete="off" spellCheck={false}
          style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontFamily: 'var(--mono)', fontSize: '.78rem', caretColor: 'var(--a)', minWidth: 0 }}
        />
      </div>
      <div style={{ color: 'var(--mu2)', fontFamily: 'var(--mono)', fontSize: '.64rem', textAlign: 'center', padding: '5px 16px 11px', letterSpacing: '.03em' }}>
        Try <span style={{ color: 'var(--a3)' }}>help</span> · <span style={{ color: 'var(--a3)' }}>music</span> · <span style={{ color: 'var(--a3)' }}>filter</span> · any <span style={{ color: 'var(--a3)' }}>.command</span>
      </div>
    </div>
  )
}

export default function Home() {
  useReveal()
  return (
    <>
      {/* HERO */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', padding: 'clamp(80px,10vw,110px) clamp(16px,6vw,76px) clamp(60px,8vw,90px)' }}>
        <div className="dots" />
        {[{w:700,c:'rgba(0,180,240,.08)',t:'-10%',l:'-14%',d:'7s'},{w:500,c:'rgba(0,229,255,.06)',b:'-5%',r:'-8%',d:'10s'}].map((g,i)=>(
          <div key={i} style={{position:'absolute',width:g.w,height:g.w,borderRadius:'50%',background:`radial-gradient(circle,${g.c} 0%,transparent 70%)`,top:(g as any).t,left:(g as any).l,bottom:(g as any).b,right:(g as any).r,pointerEvents:'none',animation:`gp ${g.d} ease-in-out infinite`}}/>
        ))}
        <div className="wrap" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 48, animation: 'fadeUp .6s .1s ease both' }}>
            <LogoRing size={180} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }} id="hero-grid">
            <div>
              <div className="badge" style={{ animation: 'fadeUp .5s ease both' }}><span className="bd" />ONLINE &bull; 99.9% UPTIME</div>
              <p style={{ fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--a3)', marginBottom: 8, animation: 'fadeUp .5s .07s ease both' }}>&gt; the sound of your server</p>
              <h1 style={{ fontFamily: 'var(--sans)', fontSize: 'clamp(2.8rem,6vw,5.2rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-.02em', marginBottom: 18, animation: 'fadeUp .5s .14s ease both' }}>
                <span style={{ color: 'var(--text)' }}>Wavii </span>
                <span style={{ background: 'linear-gradient(135deg,var(--a3),var(--c),var(--p3))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Music</span>
              </h1>
              <p style={{ fontSize: '1rem', color: 'var(--mu3)', maxWidth: 460, marginBottom: 32, lineHeight: 1.8, animation: 'fadeUp .5s .21s ease both' }}>
                The ultimate Discord music bot. Stream from <strong style={{ color: 'var(--text)' }}>Spotify, YouTube, SoundCloud</strong> and 10+ platforms with crystal-clear audio.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', animation: 'fadeUp .5s .28s ease both' }}>
                <a href={INVITE} target="_blank" rel="noopener noreferrer" className="btn-p" style={{ textDecoration: 'none' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.09.118 18.122.142 18.143a19.888 19.888 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                  Add to Server — Free
                </a>
                <Link href="/commands" className="btn-o">View Commands →</Link>
              </div>
              <div style={{ display: 'flex', gap: 'clamp(22px,4vw,48px)', marginTop: 36, flexWrap: 'wrap', animation: 'fadeUp .5s .35s ease both' }}>
                {[{n:50000,s:'+',l:'Servers'},{n:2000000,s:'',l:'Songs Played'},{n:99,s:'%',l:'Uptime'},{n:40,s:'+',l:'Commands'}].map(s=>(
                  <div key={s.l}><CountUp target={s.n} suffix={s.s}/><div style={{fontFamily:'var(--mono)',fontSize:'.68rem',color:'var(--mu2)',letterSpacing:'.06em',marginTop:2}}>{s.l}</div></div>
                ))}
              </div>
            </div>
            <div style={{ animation: 'fadeRight .7s .2s ease both' }}><Terminal /></div>
          </div>
        </div>
        <style>{`@media(max-width:900px){#hero-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* FEATURES */}
      <section className="sec" style={{ background: 'var(--bg2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,var(--a),transparent)' }} />
        <div className="wrap">
          <div className="badge rv"><span className="bd" />system_capabilities</div>
          <h2 className="ph rv">Why Choose <span className="gr">Wavii</span><span className="cur">_</span></h2>
          <p className="pd rv" style={{ marginBottom: 48 }}>Built for music lovers and server admins — powerful, smooth, always on.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
            {[
              {icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,c:'rgba(0,180,240,.14)',cc:'var(--a3)',name:'Multi-Source Streaming',desc:'YouTube, Spotify, SoundCloud, Apple Music, Deezer and 8+ more.'},
              {icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="4" y1="21" x2="4" y2="14"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>,c:'rgba(0,229,255,.12)',cc:'var(--c)',name:'Real-Time Filters',desc:'Bassboost, 8D, nightcore, lofi, vaporwave, karaoke — zero lag.'},
              {icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,c:'rgba(99,102,241,.12)',cc:'var(--p3)',name:'Lightning Fast',desc:'Sub-50ms response. Optimized Lavalink nodes across 3 regions.'},
              {icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,c:'rgba(251,191,36,.1)',cc:'#fbbf24',name:'24/7 Music Mode',desc:'Stays in your voice channel all day, every day. Auto-reconnects.'},
            ].map((f,i)=>(
              <div key={f.name} className="rv" style={{transitionDelay:`${i*60}ms`,background:'var(--card)',border:'1px solid var(--border)',borderRadius:12,padding:'26px 22px',transition:'all .3s',cursor:'default'}}
                onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.transform='translateY(-4px)';el.style.borderColor='rgba(0,180,240,.25)';el.style.boxShadow='0 16px 40px rgba(0,0,0,.4)'}}
                onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.transform='';el.style.borderColor='var(--border)';el.style.boxShadow=''}}>
                <div style={{width:44,height:44,borderRadius:10,background:f.c,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:16,color:f.cc}}>{f.icon}</div>
                <div style={{fontFamily:'var(--mono)',fontSize:'.84rem',fontWeight:700,color:'var(--text)',marginBottom:8}}><span style={{color:'var(--a3)'}}>{'> '}</span>{f.name}</div>
                <p style={{fontSize:'.8rem',color:'var(--mu2)',lineHeight:1.6}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec-sm" style={{ background: 'var(--bg3)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <div className="rv"><LogoRing size={80} /></div>
          <h2 className="rv" style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700 }}>
            Ready to upgrade your server's <span style={{ background: 'linear-gradient(135deg,var(--a3),var(--c))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>music experience</span>?
          </h2>
          <p className="rv" style={{ color: 'var(--mu3)', fontFamily: 'var(--mono)', fontSize: '.85rem' }}>Join 1,000+ servers already using Wavii. Free forever, premium if you want more.</p>
          <div className="rv" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={INVITE} target="_blank" rel="noopener noreferrer" className="btn-p" style={{ textDecoration: 'none' }}>Add Wavii — It's Free</a>
            <Link href="/premium" className="btn-o">See Premium Plans →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
