'use client'
import { useEffect, useRef } from 'react'
import img from '../../public/images/img9.webp'

const stats = [
  { num: '60+',  label: 'Members'       },
  { num: '8',    label: 'Years Together' },
  { num: '100+', label: 'Performances'  },
]

export default function Hero() {
  const bgRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `scale(1.07) translateY(${window.scrollY * 0.12}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // Space content + stats vertically — no absolute positioning for stats
        justifyContent: 'center',
        overflow: 'hidden',
        paddingBottom: '80px', // room for scroll hint at bottom
      }}
    >
      {/* ── Background Image ── */}
      <div
        ref={bgRef}
        style={{
          position: 'absolute', inset: 0,
          backgroundImage:
            `url(${img.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          transform: 'scale(1.07)',
          transition: 'transform 0.1s linear',
        }}
      />

      {/* ── Dark overlay ── */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background:
            'linear-gradient(160deg, rgba(10, 26, 58, 0.6) 0%, rgba(10, 26, 58, 0.8) 50%, rgba(10, 26, 58, 0.6) 100%)',
        }}
      />

      {/* ── Bottom fade ── */}
      {/* <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px',
          background: 'linear-gradient(to top, #f5eed8, transparent)',
          pointerEvents: 'none',
        }}
      /> */}

      {/* ── Main Content block — flows naturally, no absolute ── */}
      <div
        className="animate-fadeUp"
        style={{
          position: 'relative', zIndex: 10,
          textAlign: 'center',
          padding: '4rem 1.5rem 2rem',
          maxWidth: '780px', width: '100%',
        }}
      >
        {/* Badge */}
        {/* <div
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            border: '1px solid rgba(226,185,69,0.45)',
            backgroundColor: 'rgba(226,185,69,0.12)',
            color: '#e2b945',
            fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '7px 20px', borderRadius: '999px', marginBottom: '1.6rem',
          }}
        >
          <span style={{ fontSize: '0.55rem' }}>✦</span>
          Seventh-day Adventist Church Choir
        </div> */}

        {/* Headline */}
        <h1
          className="font-playfair"
          style={{
            color: '#ffffff',
            fontSize: 'clamp(2rem, 5.5vw, 4.2rem)',
            lineHeight: 1.18,
            marginBottom: '1.2rem',
          }}
        >
          Raising Our Voices<br />
          in{' '}
          <em style={{ color: '#e2b945', fontStyle: 'italic' }}>
            Praise &amp; Worship
          </em>
        </h1>

        {/* Subheading */}
        <p
          style={{
            color: '#ffffff',
            fontSize: '1rem', lineHeight: 1.85,
            fontWeight: 300,
            maxWidth: '540px', margin: '0 auto 2.4rem',
          }}
        >
          Calvary Choir UDOM sings to glorify God and uplift every heart. Join us as
          we minister through sacred music, hymns, and the power of united voices.
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#watch"
            className="font-bold uppercase transition-all duration-200"
            style={{
              backgroundColor: '#e2b945', color: '#0a1a3a',
              fontSize: '0.88rem', letterSpacing: '0.08em',
              padding: '14px 32px', borderRadius: '4px',
              textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f5d98b')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e2b945')}
          >
            Watch Us Perform
          </a>
          <a
            href="#about"
            className="uppercase transition-all duration-200"
            style={{
              border: '2px solid rgba(255,255,255,0.4)', color: '#ffffff',
              fontSize: '0.88rem', letterSpacing: '0.08em',
              padding: '12px 30px', borderRadius: '4px',
              textDecoration: 'none', display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#e2b945'
              e.currentTarget.style.color = '#e2b945'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'
              e.currentTarget.style.color = '#ffffff'
            }}
          >
            Our Story
          </a>
        </div>
      </div>

      {/* ── Stats Row — sits BELOW content in normal flow, no absolute ── */}
      <div
        style={{
          position: 'relative', zIndex: 10,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0',
          backgroundColor: 'rgba(10,26,58,0.6)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(226,185,69,0.22)',
          borderRadius: '12px',   // rounded rect instead of pill — no circle on mobile
          padding: '16px 32px',
          margin: '2rem 1.5rem 0', // space from buttons, never overlaps
          maxWidth: '520px',
          width: 'calc(100% - 3rem)',
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'center',
              // Each stat takes equal share
              flex: '1 1 auto',
              minWidth: '80px',
            }}
          >
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div
                className="font-playfair"
                style={{ color: '#e2b945', fontSize: '1.9rem', fontWeight: 700, lineHeight: 1 }}
              >
                {s.num}
              </div>
              <div
                style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.65rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', marginTop: '5px',
                }}
              >
                {s.label}
              </div>
            </div>
            {/* Divider — only between items */}
            {i < stats.length - 1 && (
              <div
                style={{
                  width: '1px', height: '32px', flexShrink: 0,
                  backgroundColor: 'rgba(226,185,69,0.25)',
                  margin: '0 8px',
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* ── Scroll hint — always at very bottom ── */}
      <div
        className="animate-bounce"
        style={{
          position: 'absolute', bottom: '18px',
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          color: 'rgba(255,255,255,0.35)',
          fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase',
        }}
      >
        Scroll
        <span
          style={{
            display: 'block', width: '1px', height: '22px',
            backgroundColor: 'rgba(255,255,255,0.2)', marginTop: '4px',
          }}
        />
      </div>
    </section>
  )
}