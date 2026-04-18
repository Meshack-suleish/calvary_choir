'use client'
import { Play, Music2, Music, Headphones, Radio } from 'lucide-react'

const platforms = [
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    Icon: Play,
    color: '#FF0000',
    bg: 'rgba(255,0,0,0.07)',
    border: 'rgba(255,0,0,0.18)',
  },
  {
    name: 'Spotify',
    href: 'https://spotify.com',
    Icon: Music2,
    color: '#1DB954',
    bg: 'rgba(29,185,84,0.07)',
    border: 'rgba(29,185,84,0.2)',
  },
  {
    name: 'Apple Music',
    href: 'https://music.apple.com',
    Icon: Music,
    color: '#fc3c44',
    bg: 'rgba(252,60,68,0.07)',
    border: 'rgba(252,60,68,0.18)',
  },
  {
    name: 'Audiomack',
    href: 'https://audiomack.com',
    Icon: Headphones,
    color: '#f4a51d',
    bg: 'rgba(244,165,29,0.07)',
    border: 'rgba(244,165,29,0.2)',
  },
  {
    name: 'Boomplay',
    href: 'https://boomplay.com',
    Icon: Radio,
    color: '#0a1a3a',
    bg: 'rgba(10,26,58,0.06)',
    border: 'rgba(10,26,58,0.15)',
  },
]

export default function VideoSection() {
  return (
    <section id="watch" style={{ backgroundColor: '#ffffff', padding: '6rem 1.5rem' }}>

      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto 3rem' }}>
        <p style={{
          color: '#e2b945', fontSize: '0.7rem', letterSpacing: '0.2em',
          textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem',
        }}>
          Watch &amp; Listen
        </p>
        <h2 className="font-playfair" style={{
          color: '#0a1a3a',
          fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
          lineHeight: 1.25,
        }}>
          Feel the Spirit of Our Music
        </h2>
        <p style={{ color: '#5a5a7a', marginTop: '0.8rem', lineHeight: 1.85 }}>
          From Sabbath worship to special concerts, our choir brings sacred song to life.
          Watch a powerful choral worship performance below.
        </p>
      </div>

      {/* Video Embed */}
      <div style={{
        maxWidth: '860px', margin: '0 auto',
        borderRadius: '16px', overflow: 'hidden',
        boxShadow: '0 24px 72px rgba(10,26,58,0.18)',
      }}>
        <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
          <iframe
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
            src="https://www.youtube.com/embed/LArZFBWMJT0?si=yFlFk9m-xto39uby"
            title="Calvary Choir UDOM Worship Performance"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* Caption */}
      <p style={{
        textAlign: 'center', color: '#5a5a7a',
        fontSize: '0.85rem', fontStyle: 'italic', marginTop: '1rem',
      }}>
        Calvary Choir UDOM Powerful Worship , Featured Performance
      </p>

      {/* ── Platform Links ── */}
      {/* <div style={{ maxWidth: '860px', margin: '2.5rem auto 0' }}>

        {/* Divider + label */}
        {/* <div style={{
          display: 'flex', alignItems: 'center', gap: '1rem',
          marginBottom: '1.4rem',
        }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(10,26,58,0.08)' }} />
          <p style={{
            color: '#5a5a7a', fontSize: '0.7rem',
            letterSpacing: '0.18em', textTransform: 'uppercase',
            whiteSpace: 'nowrap', margin: 0,
          }}>
            Also available on
          </p>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(10,26,58,0.08)' }} />
        </div>

        {/* Platform pills */}
        {/* <div style={{
          display: 'flex', justifyContent: 'center',
          flexWrap: 'wrap', gap: '0.75rem',
        }}>
          {platforms.map(({ name, href, Icon, color, bg, border }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={name}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                backgroundColor: bg,
                border: `1px solid ${border}`,
                borderRadius: '999px',
                padding: '9px 20px',
                textDecoration: 'none',
                color: color,
                fontSize: '0.82rem',
                fontWeight: 600,
                letterSpacing: '0.02em',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = `0 8px 20px ${border}`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <Icon size={16} strokeWidth={2.2} />
              {name}
            </a>
          ))} 
        </div> 
      </div> */}

    </section>
  )
}