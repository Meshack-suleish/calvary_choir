'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import logo from '../../public/images/calvary_logo.jpg'
import Image from 'next/image'

const navLinks = [
  { label: 'About',   href: '#about'   },
  { label: 'Watch',   href: '#watch'   },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events',  href: '#events'  },
  { label: 'Contact', href: '#join'    },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Main Nav ── always solid navy, never transparent */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: '#0a1a3a',
          borderBottom: '3px solid #e2b945',
          boxShadow: scrolled
            ? '0 6px 28px rgba(0,0,0,0.45)'
            : '0 2px 12px rgba(0,0,0,0.25)',
          transition: 'box-shadow 0.3s',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">

          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 group no-underline">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xl
                         group-hover:scale-110 transition-transform duration-200"
              style={{ backgroundColor: '#e2b945' }}
            >
                <Image src={logo} alt="Calvary Choir Logo" className="object-cover rounded-full" />
            </div>
            <div>
              <p className="font-playfair text-white text-[1.05rem] leading-tight m-0">
                Calvary Choir{' '}
                <span style={{ color: '#e2b945' }}>UDOM</span>
              </p>
              <span
                className="block text-[9px] tracking-[0.18em] uppercase font-lato font-light"
                style={{ color: 'rgba(226,185,69,10)' }}
              >
                Seventh-day Adventist
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-8 list-none items-center m-0 p-0">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-[0.82rem] uppercase tracking-[0.1em] no-underline
                             relative group transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.78)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#e2b945')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.78)')}
                >
                  {label}
                  <span
                    className="absolute -bottom-1 left-0 w-0 h-[1px]
                               group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: '#e2b945' }}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#join"
            className="hidden md:inline-block font-bold text-[0.82rem] px-5 py-2 rounded
                       uppercase tracking-[0.1em] no-underline
                       hover:-translate-y-0.5 transition-all duration-200"
            style={{ backgroundColor: '#e2b945', color: '#0a1a3a' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f5d98b')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e2b945')}
          >
            Join Us
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-1 bg-transparent border-none cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 bg-white rounded"
              style={{
                transition: 'transform 0.3s',
                transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 bg-white rounded"
              style={{ transition: 'opacity 0.3s', opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 bg-white rounded"
              style={{
                transition: 'transform 0.3s',
                transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          position: 'fixed',
          top: 68,
          left: 0,
          right: 0,
          zIndex: 40,
          backgroundColor: '#0a1a3a',
          borderBottom: menuOpen ? '2px solid rgba(226,185,69,0.25)' : 'none',
          maxHeight: menuOpen ? '400px' : '0px',
          opacity: menuOpen ? 1 : 0,
          transition: 'max-height 0.35s ease, opacity 0.3s ease',
        }}
      >
        <div className="flex flex-col px-6 py-5" style={{ gap: '2px' }}>
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-base py-3 capitalize tracking-wide no-underline transition-colors"
              style={{
                color: 'rgba(255,255,255,0.85)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#e2b945')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#join"
            className="mt-4 font-bold text-center py-3 rounded uppercase tracking-widest
                       text-sm no-underline transition-colors"
            style={{ backgroundColor: '#e2b945', color: '#0a1a3a' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f5d98b')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#e2b945')}
            onClick={() => setMenuOpen(false)}
          >
            Join the Choir
          </a>
        </div>
      </div>
    </>
  )
}