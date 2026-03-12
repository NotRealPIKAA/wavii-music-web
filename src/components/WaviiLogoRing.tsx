'use client'
import Image from 'next/image'

interface WaviiLogoRingProps {
  size?: number        // diameter in px of the image
  ringPad?: number     // extra px around image for ring
  className?: string
  style?: React.CSSProperties
  float?: boolean      // enable floating animation
  noSpin?: boolean     // disable ring spin
}

/**
 * Wavii logo surrounded by a glowing, spinning border ring.
 * Usage:
 *   <WaviiLogoRing size={160} />
 *   <WaviiLogoRing size={80} ringPad={14} />
 */
export default function WaviiLogoRing({
  size = 160,
  ringPad = 16,
  className,
  style,
  float = true,
  noSpin = false,
}: WaviiLogoRingProps) {
  const total = size + ringPad * 2

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: total,
        height: total,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Outer soft glow backdrop */}
      <div style={{
        position: 'absolute',
        inset: -20,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,180,240,.18) 0%, rgba(0,229,255,.06) 50%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'gp 4s ease-in-out infinite',
      }} />

      {/* Outer spinning conic gradient ring */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        padding: 2,
        background: 'conic-gradient(from 0deg, #00b4f0, #00e5ff, #a5b4fc, #00b4f0)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        animation: noSpin ? 'none' : 'ring-spin 4s linear infinite',
        boxShadow: '0 0 20px rgba(0,180,240,.5), 0 0 40px rgba(0,229,255,.2)',
      }} />

      {/* Inner reverse-spin dashed ring */}
      <div style={{
        position: 'absolute',
        inset: 6,
        borderRadius: '50%',
        border: '1px dashed rgba(0,180,240,.35)',
        animation: noSpin ? 'none' : 'ring-spin2 8s linear infinite',
      }} />

      {/* Orbit dots */}
      {[0, 120, 240].map((deg, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: total,
          height: total,
          borderRadius: '50%',
          animation: noSpin ? 'none' : `ring-spin ${5 + i}s linear infinite`,
          animationDelay: `${i * -1.5}s`,
          pointerEvents: 'none',
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: i === 0 ? 7 : i === 1 ? 5 : 4,
            height: i === 0 ? 7 : i === 1 ? 5 : 4,
            borderRadius: '50%',
            background: i === 0 ? 'var(--a3)' : i === 1 ? 'var(--c)' : 'var(--p3)',
            boxShadow: i === 0
              ? '0 0 8px var(--a3), 0 0 16px var(--a)'
              : i === 1
              ? '0 0 6px var(--c), 0 0 12px var(--c2)'
              : '0 0 6px var(--p3)',
            transform: `translate(-50%,-50%) rotate(${deg}deg) translateY(${-(total / 2 + 2)}px) rotate(-${deg}deg)`,
          }} />
        </div>
      ))}

      {/* The logo image itself */}
      <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 2,
        animation: float ? 'logo-float 4s ease-in-out infinite' : 'none',
        boxShadow: '0 0 30px rgba(0,180,240,.3), 0 0 60px rgba(0,229,255,.1)',
      }}>
        <Image
          src="/wavii-logo.png"
          alt="Wavii Music Logo"
          width={size}
          height={size}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
          priority
        />
      </div>
    </div>
  )
}

/* ── Small logo variant (just the image, no ring — for nav/footer) ── */
export function WaviiLogoIcon({ size = 32 }: { size?: number }) {
  return (
    <div style={{
      width: size, height: size,
      borderRadius: '50%',
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow: '0 0 10px rgba(0,180,240,.45)',
      border: '1.5px solid rgba(0,180,240,.4)',
    }}>
      <Image
        src="/wavii-logo.png"
        alt="Wavii"
        width={size}
        height={size}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        priority
      />
    </div>
  )
}
