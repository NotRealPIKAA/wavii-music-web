'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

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

const TABS = [
  { id:'music',    label:'Music',    count:14, ic:'#67e8f9',   ib:'rgba(0,212,255,.13)',  bc:'rgba(0,212,255,.2)',   bbd:'#00d4ff',
    icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
    desc:'Play, control and manage music playback in your Discord voice channel from any supported platform.'},
  { id:'playlist', label:'Playlist', count:9,  ic:'var(--a3)', ib:'rgba(124,58,237,.13)', bc:'rgba(124,58,237,.22)', bbd:'var(--a)',
    icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15V6M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/><path d="M12 12H3M16 6H3M12 18H3"/></svg>,
    desc:'Create, manage and load personal playlists. Save your queue, add tracks and play your collection anytime.'},
  { id:'filter',   label:'Filter',   count:8,  ic:'var(--p3)', ib:'rgba(219,39,119,.12)', bc:'rgba(219,39,119,.22)', bbd:'var(--p)',
    icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>,
    desc:'Apply real-time audio effects to your stream. 8D, bassboost, nightcore, lofi, vaporwave, karaoke — all instant.'},
  { id:'utility',  label:'Utility',  count:9,  ic:'#fbbf24',  ib:'rgba(251,191,36,.1)',  bc:'rgba(251,191,36,.22)', bbd:'#fbbf24',
    icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    desc:'General utility and server management — autorole, help, invite, ping, stats, support, uptime, userinfo, welcome.'},
  { id:'premium-tab', label:'Premium', count:3, ic:'#4ade80', ib:'rgba(74,222,128,.1)', bc:'rgba(74,222,128,.22)', bbd:'#4ade80',
    icon:<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    desc:'Exclusive commands unlocked with Wavii Pro or Server subscription. Custom prefix, lyrics and engine switching.'},
]

export default function CommandsPage() {
  useReveal()
  const [active, setActive] = useState('music')
  const tab = TABS.find(t => t.id === active)!
  return (
    <section className="sec">
      <div className="wrap">
        {/* Header with Wavii logo */}
        <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:18}} className="rv">
          <div style={{position:'relative',width:44,height:44,flexShrink:0}}>
            <div style={{position:'absolute',inset:-2,borderRadius:'50%',padding:1.5,background:'conic-gradient(from 0deg,#00b4f0,#00e5ff,#a5b4fc,#00b4f0)',WebkitMask:'linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)',WebkitMaskComposite:'xor',maskComposite:'exclude',animation:'ring-spin 4s linear infinite',boxShadow:'0 0 12px rgba(0,180,240,.5)'}}/>
            <div style={{width:44,height:44,borderRadius:'50%',overflow:'hidden',position:'relative',zIndex:1}}><Image src="/wavii-logo.png" alt="Wavii" width={44} height={44} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
          </div>
          <div>
            <div style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(0,212,255,.08)',border:'1px solid rgba(0,212,255,.22)',borderRadius:100,padding:'4px 14px',fontFamily:'var(--mono)',fontSize:'.62rem',color:'#67e8f9',letterSpacing:'.1em',marginBottom:6}}>
              <span style={{width:6,height:6,borderRadius:'50%',background:'#00d4ff',boxShadow:'0 0 6px #00d4ff',animation:'pdot 2s ease infinite',display:'inline-block'}}/>
              core_modules
            </div>
            <h1 className="ph" style={{margin:0}}>Command <span style={{background:'linear-gradient(135deg,#00d4ff,#a78bfa)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Modules</span><span className="cur">_</span></h1>
          </div>
        </div>
        <p className="pd rv" style={{marginBottom:40}}>Every command organized into focused categories. Click a tab to explore each module.</p>

        {/* Tab bar */}
        <div style={{borderBottom:'1px solid var(--border)',marginBottom:0}}>
          <div style={{display:'flex',gap:0,overflowX:'auto',scrollbarWidth:'none'}}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setActive(t.id)} style={{
                padding:'10px 22px 12px', background:'transparent', border:'none',
                borderBottom: active===t.id ? '2px solid #00d4ff' : '2px solid transparent',
                color: active===t.id ? '#fff' : 'var(--mu2)',
                fontFamily:'var(--mono)', fontSize:'.75rem', fontWeight: active===t.id?700:400,
                cursor:'pointer', whiteSpace:'nowrap', flexShrink:0, letterSpacing:'.04em',
                marginBottom:-1, transition:'color .2s,border-color .2s',
              }}>
                {active===t.id ? `[ ${t.label} ]` : t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Module card */}
        <div style={{marginTop:20,marginBottom:60}} id="mod-card">
          <div style={{background:'var(--card)',border:'1px solid var(--border)',borderRadius:14,padding:'clamp(24px,3.5vw,36px)',display:'flex',alignItems:'flex-start',gap:24,transition:'border-color .25s'}}
            onMouseEnter={e=>(e.currentTarget as HTMLElement).style.borderColor=tab.bc}
            onMouseLeave={e=>(e.currentTarget as HTMLElement).style.borderColor='var(--border)'}>
            <div style={{width:92,height:92,minWidth:92,background:tab.ib,border:`1px solid ${tab.bc}`,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',color:tab.ic,flexShrink:0,boxShadow:`0 0 20px ${tab.bc}`}}>
              {tab.icon}
            </div>
            <div>
              <div style={{fontFamily:'var(--mono)',fontSize:'1.15rem',fontWeight:700,color:'var(--text)',marginBottom:10}}>
                <span style={{color:'#00d4ff'}}>{'> '}</span>{tab.label}
              </div>
              <p style={{fontFamily:'var(--mono)',fontSize:'.88rem',color:'var(--mu3)',marginBottom:18,lineHeight:1.65,maxWidth:600}}>{tab.desc}</p>
              <div style={{display:'inline-flex',alignItems:'center',gap:8,background:tab.ib,border:`1px solid ${tab.bc}`,borderRadius:100,padding:'5px 15px',fontFamily:'var(--mono)',fontSize:'.73rem',color:tab.ic}}>
                <div style={{width:7,height:7,borderRadius:'50%',background:tab.bbd,boxShadow:`0 0 6px ${tab.bbd}`}}/>
                {tab.count} active commands
              </div>
            </div>
          </div>
        </div>

        {/* Overview grid */}
        <h2 className="rv" style={{fontFamily:'var(--mono)',fontSize:'1.05rem',fontWeight:700,color:'var(--text)',marginBottom:20}}>
          <span style={{color:'#00d4ff'}}>{'> '}</span>All Modules Overview
        </h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14}}>
          {TABS.map((t,i)=>(
            <div key={t.id} className="rv" style={{transitionDelay:`${i*55}ms`,background:'var(--card)',border: active===t.id?`1px solid ${t.bc}`:'1px solid var(--border)',borderRadius:10,padding:'20px',cursor:'pointer',transition:'all .25s'}}
              onClick={()=>{setActive(t.id);document.getElementById('mod-card')?.scrollIntoView({behavior:'smooth',block:'center'})}}
              onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor=t.bc;(e.currentTarget as HTMLElement).style.transform='translateY(-3px)'}}
              onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor=active===t.id?t.bc:'var(--border)';(e.currentTarget as HTMLElement).style.transform=''}}>
              <div style={{color:t.ic,marginBottom:12}}>{t.icon}</div>
              <div style={{fontFamily:'var(--mono)',fontSize:'.85rem',fontWeight:700,color:'var(--text)',marginBottom:8}}>{t.label}</div>
              <div style={{display:'inline-flex',alignItems:'center',gap:6,background:t.ib,border:`1px solid ${t.bc}`,borderRadius:100,padding:'3px 10px',fontFamily:'var(--mono)',fontSize:'.65rem',color:t.ic}}>
                <div style={{width:5,height:5,borderRadius:'50%',background:t.bbd}}/>
                {t.count} commands
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
