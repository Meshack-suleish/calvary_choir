const footerLinks = {
  Navigate: [
    { label: 'Home',     href: '#home'    },
    { label: 'About Us', href: '#about'   },
    { label: 'Watch',    href: '#watch'   },
    { label: 'Gallery',  href: '#gallery' },
    { label: 'Events',   href: '#events'  },
  ],
  Engage: [
    { label: 'Join the Choir',  href: '#join' },
    { label: 'Volunteer',       href: '#join' },
    { label: 'Donate',          href: '#join' },
    { label: 'Prayer Request',  href: '#join' },
  ],
  'Service Times': [
    { label: 'Sabbath School — 9:30 AM', href: '#' },
    { label: 'Worship — 11:00 AM',       href: '#' },
    { label: 'Rehearsal — Wed 6 PM',     href: '#' },
    { label: 'Prayer — Fri 7 PM',        href: '#' },
  ],
}

const socials = [
  { label: 'Facebook',  icon: 'f',  href: '#' },
  { label: 'YouTube',   icon: '▶',  href: '#' },
  { label: 'Instagram', icon: '◉',  href: '#' },
  { label: 'WhatsApp',  icon: '✆',  href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-[#060e1f] border-t-[3px] border-gold pt-16 pb-7 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <p className="font-playfair text-white text-xl mb-3">
              Calvary Choir <span className="text-gold">UDOM</span>
            </p>
            <p className="text-white/40 text-[0.86rem] leading-[1.75] mb-5">
              A music ministry of the Seventh-day Adventist Church at the University of
              Dodoma, dedicated to glorifying God through sacred song and uplifting worship.
            </p>
            {/* Social Icons */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center
                             justify-center text-white/45 text-[0.85rem]
                             hover:border-gold hover:text-gold transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-gold text-[0.68rem] tracking-[0.18em] uppercase mb-4 font-bold">
                {heading}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/45 text-[0.86rem] hover:text-gold transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/8 pt-5 flex flex-col sm:flex-row
                        justify-between items-center gap-2">
          <p className="text-white/28 text-[0.78rem]">
            © {new Date().getFullYear()} Calvary Choir UDOM · Seventh-day Adventist Church
          </p>
          <em className="text-white/28 text-[0.75rem] not-italic italic">
            Singing to the Glory of God
          </em>
        </div>
      </div>
    </footer>
  )
}