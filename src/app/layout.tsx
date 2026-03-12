'use client'
import './globals.css'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'

// Needed so TypeScript doesn't complain about JSX in SVG components
declare global { namespace JSX { interface IntrinsicElements { [k: string]: any } } }

const INVITE = 'https://discord.com/oauth2/authorize?client_id=1424815202226016446&permissions=2184301184&integration_type=0&scope=bot'

const NAV = [
  { href: '/',         label: 'home'     },
  { href: '/commands', label: 'commands' },
  { href: '/premium',  label: 'premium'  },
  { href: '/about',    label: 'about'    },
  { href: '/faq',      label: 'faq'      },
  { href: '/team',     label: 'team'     },
]

const SONGS = ['Lo-fi Beats — ChillHub','Midnight Drive — Synthwave','Summer Vibes — Acoustic','Electric Dreams — EDM']

function NavLink({ href, label, active }) {
  const [hov, setHov] = useState(false)
  return (
    <Link href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontFamily:'var(--mono)', fontSize:'.92rem', fontWeight: active ? 700 : 500,
        color: active ? 'var(--a3)' : hov ? 'var(--text)' : 'var(--mu3)',
        textDecoration:'none', letterSpacing:'.04em',
        borderBottom: active ? '2px solid var(--a)' : '2px solid transparent',
        paddingBottom: 4, transition:'color .18s,border-color .18s',
        display:'inline-block',
      }}>
      <span style={{ color:'var(--a3)', opacity: active ? 1 : .55 }}>&gt;_</span>{label}
    </Link>
  )
}

function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  return (
    <div ref={ref}>
      <nav style={{
        position:'fixed',top:0,left:0,right:0,zIndex:200,height:70,
        display:'flex',alignItems:'center',justifyContent:'space-between',
        padding:'0 clamp(16px,5vw,64px)',
        background: scrolled ? 'rgba(3,6,15,.98)' : 'rgba(3,6,15,.9)',
        backdropFilter:'blur(24px)',
        borderBottom:`1px solid rgba(0,180,240,${scrolled?.22:.1})`,
        transition:'all .3s',
      }}>
        {/* Brand */}
        <Link href="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none',flexShrink:0}}>
          <div style={{position:'relative',width:40,height:40}}>
            <div style={{position:'absolute',inset:-2,borderRadius:'50%',padding:2,
              background:'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)',
              WebkitMask:'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
              WebkitMaskComposite:'xor',maskComposite:'exclude',
              animation:'ring-spin 4s linear infinite',boxShadow:'0 0 12px rgba(0,180,240,.5)'}} />
            <div style={{width:40,height:40,borderRadius:'50%',overflow:'hidden',position:'relative',zIndex:1}}>
              <Image src="/wavii-logo.png" alt="Wavii" width={40} height={40} style={{width:'100%',height:'100%',objectFit:'cover'}} priority />
            </div>
          </div>
          <span style={{fontFamily:'var(--mono)',fontSize:'1.05rem',fontWeight:700,color:'var(--text)',letterSpacing:'.04em'}}>
            <span style={{color:'var(--a3)'}}>{'>'}</span> wavii
          </span>
        </Link>

        {/* Desktop nav */}
        <ul style={{display:'flex',gap:'clamp(8px,2vw,30px)',listStyle:'none',alignItems:'center'}} className="nav-d">
          {NAV.map(n => <li key={n.href}><NavLink href={n.href} label={n.label} active={path===n.href} /></li>)}
        </ul>

        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <a href={INVITE} target="_blank" rel="noopener noreferrer" id="nav-cta"
            style={{display:'inline-flex',alignItems:'center',gap:7,
              background:'linear-gradient(135deg,var(--a),var(--c))',
              color:'#fff',padding:'10px 22px',borderRadius:10,
              fontFamily:'var(--mono)',fontSize:'.82rem',fontWeight:700,
              textDecoration:'none',transition:'all .25s',letterSpacing:'.03em',
              boxShadow:'0 0 20px rgba(0,180,240,.4),0 0 40px rgba(0,229,255,.12)'}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.09.118 18.122.142 18.143a19.888 19.888 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
            Add to Discord
          </a>
          <button onClick={() => setOpen(o => !o)} id="hamburger"
            style={{background:'none',border:'none',cursor:'pointer',display:'none',flexDirection:'column',gap:5,padding:4}}>
            {[0,1,2].map(i => (
              <span key={i} style={{display:'block',width:22,height:2,background:'var(--text)',borderRadius:1,
                transform: open&&i===0?'rotate(45deg) translate(5px,5px)':open&&i===2?'rotate(-45deg) translate(5px,-5px)':'none',
                opacity: open&&i===1?0:1, transition:'all .3s'}} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{position:'fixed',top:70,left:0,right:0,background:'rgba(3,6,15,.99)',backdropFilter:'blur(24px)',
          borderBottom:'1px solid rgba(0,180,240,.14)',padding:'20px clamp(16px,5vw,64px)',
          flexDirection:'column',gap:6,zIndex:199,display:'flex'}}>
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              style={{fontFamily:'var(--mono)',fontSize:'.95rem',color:path===n.href?'var(--a3)':'var(--mu3)',
                textDecoration:'none',padding:'10px 0',borderBottom:'1px solid var(--border)',fontWeight:500}}>
              <span style={{color:'var(--a3)'}}>&gt;_</span>{n.label}
            </Link>
          ))}
          <a href={INVITE} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
            style={{marginTop:12,display:'flex',justifyContent:'center',alignItems:'center',gap:8,
              background:'linear-gradient(135deg,var(--a),var(--c))',color:'#fff',padding:'11px 20px',
              borderRadius:10,fontFamily:'var(--mono)',fontSize:'.85rem',fontWeight:700,textDecoration:'none'}}>
            Add to Discord
          </a>
        </div>
      )}

      <style>{`
        @media(max-width:900px){
          .nav-d{display:none!important;}
          #nav-cta{display:none!important;}
          #hamburger{display:flex!important;}
        }
      `}</style>
    </div>
  )
}

function MiniPlayer() {
  const [cur, setCur] = useState(0)
  const [playing, setPlaying] = useState(true)
  return (
    <div style={{position:'fixed',bottom:20,left:'50%',transform:'translateX(-50%)',
      background:'rgba(3,6,15,.96)',backdropFilter:'blur(24px)',
      border:'1px solid rgba(0,180,240,.22)',borderRadius:100,
      padding:'9px 20px',display:'flex',alignItems:'center',gap:12,
      zIndex:300,minWidth:'min(380px,90vw)',maxWidth:'90vw',
      boxShadow:'0 8px 40px rgba(0,0,0,.7)',animation:'slideup .8s 1s ease both'}}>
      <div style={{position:'relative',width:34,height:34,flexShrink:0}}>
        <div style={{position:'absolute',inset:-2,borderRadius:'50%',padding:1.5,
          background:'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)',
          WebkitMask:'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',
          WebkitMaskComposite:'xor',maskComposite:'exclude',
          animation:playing?'ring-spin 3s linear infinite':'none',
          boxShadow:'0 0 8px rgba(0,180,240,.6)'}} />
        <div style={{width:34,height:34,borderRadius:'50%',overflow:'hidden',position:'relative',zIndex:1}}>
          <Image src="/wavii-logo.png" alt="Wavii" width={34} height={34} style={{width:'100%',height:'100%',objectFit:'cover'}} />
        </div>
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontFamily:'var(--mono)',fontSize:'.72rem',fontWeight:700,color:'var(--text)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{SONGS[cur]}</div>
        <div style={{fontFamily:'var(--mono)',fontSize:'.62rem',color:'var(--mu2)'}}>Now Playing</div>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:2,flexShrink:0}}>
        {[5,11,7,13,5].map((h,i) => (
          <div key={i} style={{width:2,height:h,borderRadius:1,background:i===2?'var(--p3)':'var(--a3)',
            animation:'wbar 1.1s ease-in-out infinite',animationDelay:`${[0,.1,.2,.15,.05][i]}s`,
            animationPlayState:playing?'running':'paused'}} />
        ))}
      </div>
      <div style={{display:'flex',gap:9,alignItems:'center'}}>
        <button onClick={() => setCur(c=>(c-1+SONGS.length)%SONGS.length)}
          style={{background:'none',border:'none',color:'var(--mu2)',cursor:'pointer',fontSize:'.9rem',padding:3}}>⏮</button>
        <button onClick={() => setPlaying(p=>!p)}
          style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,var(--a),var(--c))',
            color:'#fff',fontSize:'.75rem',display:'flex',alignItems:'center',justifyContent:'center',
            border:'none',cursor:'pointer',boxShadow:'0 0 12px rgba(0,180,240,.4)'}}>
          {playing?'⏸':'▶'}
        </button>
        <button onClick={() => setCur(c=>(c+1)%SONGS.length)}
          style={{background:'none',border:'none',color:'var(--mu2)',cursor:'pointer',fontSize:'.9rem',padding:3}}>⏭</button>
      </div>
    </div>
  )
}

/* ── SVG icons for footer social links ── */
const DiscordSVG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.01.052.04.1.083.127a19.888 19.888 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
)

const GitHubSVG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

const InstagramSVG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
)

/* ── social button hover colours ── */
const SOCIALS = [
  {
    label: 'Support',
    href:  'https://discord.gg/nightowl-chill-vc-gaming-giveways-1215285113324179507',
    icon:  <DiscordSVG />,
    hoverColor: '#5865F2',
    hoverBorder: 'rgba(88,101,242,.5)',
    hoverGlow: 'rgba(88,101,242,.25)',
  },
  {
    label: 'GitHub',
    href:  'https://github.com/NotRealPIKAA',
    icon:  <GitHubSVG />,
    hoverColor: '#e2e8f0',
    hoverBorder: 'rgba(226,232,240,.35)',
    hoverGlow: 'rgba(226,232,240,.1)',
  },
  {
    label: 'Instagram',
    href:  'https://www.instagram.com/notrealpikaa/?hl=en',
    icon:  <InstagramSVG />,
    hoverColor: '#e1306c',
    hoverBorder: 'rgba(225,48,108,.45)',
    hoverGlow: 'rgba(225,48,108,.2)',
  },
]

function SocialBtn({ label, href, icon, hoverColor, hoverBorder, hoverGlow }: typeof SOCIALS[0]) {
  const [hov, setHov] = useState(false)
  return (
    <a
      href={href}
      target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: '8px 16px',
        borderRadius: 9,
        border: `1px solid ${hov ? hoverBorder : 'var(--border)'}`,
        background: hov ? `${hoverGlow}` : 'transparent',
        color: hov ? hoverColor : 'var(--mu2)',
        display: 'flex', alignItems: 'center', gap: 8,
        textDecoration: 'none',
        transition: 'all .22s',
        fontFamily: 'var(--mono)', fontSize: '.74rem', fontWeight: 500,
        boxShadow: hov ? `0 0 14px ${hoverGlow}` : 'none',
      }}
    >
      {icon}
      {label}
    </a>
  )
}

function Footer() {
  const legalLinks = [
    {href:'#',        label:'Dashboard' },
    {href:'/terms',   label:'Terms'     },
    {href:'/privacy', label:'Privacy'   },
    {href:'/terms#policy',      label:'Policy'     },
    {href:'/terms#refunds',     label:'Refunds'    },
    {href:'/terms#dmca',        label:'DMCA'       },
    {href:'/terms#defamation',  label:'Defamation' },
    {href:'#',                  label:'Contact'    },
  ]
  return (
    <footer style={{
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      padding: 'clamp(32px,5vw,56px) clamp(16px,6vw,80px) 28px',
    }}>
      <div className="wrap">

        {/* Legal row */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 20,
        }}>
          <p style={{ fontFamily:'var(--mono)', fontSize:'.7rem', color:'var(--mu2)' }}>
            © 2026 Wavii Music Bot. All rights reserved.
          </p>
          <div style={{ display:'flex', gap:'clamp(10px,2vw,22px)', flexWrap:'wrap', alignItems:'center' }}>
            {legalLinks.map(l => (
              <Link key={l.label} href={l.href}
                style={{
                  fontFamily: 'var(--mono)', fontSize: '.72rem',
                  color: l.label==='Dashboard' ? 'var(--a3)' : 'var(--mu2)',
                  textDecoration: 'none', transition: 'color .18s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--a3)'}
                onMouseLeave={e => e.currentTarget.style.color = l.label==='Dashboard' ? 'var(--a3)' : 'var(--mu2)'}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'var(--border)', marginBottom: 20 }} />

        {/* Social icons row */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {SOCIALS.map(s => <SocialBtn key={s.label} {...s} />)}
        </div>

      </div>
    </footer>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="Wavii Music — The ultimate Discord music bot." />
        <title>Wavii Music — Discord Music Bot</title>
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: 70 }}>{children}</main>
        <Footer />
        <MiniPlayer />
      </body>
    </html>
  )
}
