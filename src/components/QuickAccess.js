const cards = [
  {
    icon: '📅',
    iconBg: 'bg-blue-50',
    arrowColor: 'text-blue-700',
    title: 'Upcoming Events',
    desc: 'View our rehearsal schedule, concerts, and worship services for the season.',
    href: '#events',
  },
  {
    icon: '👥',
    iconBg: 'bg-amber-50',
    arrowColor: 'text-amber-700',
    title: 'Meet the Choir',
    desc: 'Learn about our members, music directors, and the leadership behind our ministry.',
    href: '#about',
  },
  {
    icon: '🎵',
    iconBg: 'bg-blue-50',
    arrowColor: 'text-blue-700',
    title: 'Our Music',
    desc: 'Explore our repertoire of hymns, anthems, gospel spirituals, and original pieces.',
    href: '#watch',
  },
  {
    icon: '🎤',
    iconBg: 'bg-amber-50',
    arrowColor: 'text-amber-700',
    title: 'Join the Choir',
    desc: 'We welcome new voices. Auditions and open rehearsals available throughout the year.',
    href: '#join',
  },
]

export default function QuickAccess() {
  return (
    <section id="access" className="bg-off-white py-24 px-6">
      <div className="text-center max-w-xl mx-auto mb-14">
        <p className="text-gold text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-2">
          Quick Access
        </p>
        <h2 className="font-playfair text-navy text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.25]">
          Everything You Need, Right Here
        </h2>
        <p className="text-text-muted mt-3 leading-[1.85]">
          Explore our choir&apos;s offerings from upcoming performances to joining our
          family of singers.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.href}
            className="bg-white rounded-2xl px-6 py-8 text-center
                       hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(10,26,58,0.13)]
                       transition-all duration-250 block group"
          >
            <div className={`w-14 h-14 rounded-full ${card.iconBg} flex items-center
                             justify-center text-2xl mx-auto mb-5`}>
              {card.icon}
            </div>
            <h3 className="font-playfair text-navy text-[1.08rem] mb-2">{card.title}</h3>
            <p className="text-text-muted text-[0.85rem] leading-[1.65]">{card.desc}</p>
            <div className={`mt-5 text-lg font-bold ${card.arrowColor}
                             group-hover:translate-x-1 transition-transform duration-200`}>
              →
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}