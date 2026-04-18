const events = [
  {
    day: '12',
    month: 'Apr',
    title: 'Sabbath Morning Worship',
    desc: 'Weekly worship service — choir leads in song and praise. 11:00 AM, Main Sanctuary.',
    tag: 'Weekly',
  },
  {
    day: '19',
    month: 'Apr',
    title: 'Spring Concert: "Songs of Zion"',
    desc: 'An evening of sacred music, hymns, and gospel anthems. 6:00 PM, Church Auditorium.',
    tag: 'Concert',
  },
  {
    day: '23',
    month: 'Apr',
    title: 'Choir Rehearsal — New Members Welcome',
    desc: 'Open rehearsal for all interested singers. All voice parts needed. 6:00 PM, Music Room.',
    tag: 'Rehearsal',
  },
  {
    day: '10',
    month: 'May',
    title: "Mother's Day Special Worship",
    desc: "A special musical tribute for Mother's Day. Featuring soloists and full choir.",
    tag: 'Special',
  },
]

export default function Events() {
  return (
    <section id="events" className="bg-off-white py-24 px-6">
      <div className="text-center max-w-xl mx-auto mb-14">
        <p className="text-gold text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-2">
          Upcoming Events
        </p>
        <h2 className="font-playfair text-navy text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.25]">
          Mark Your Calendar
        </h2>
        <p className="text-text-muted mt-3 leading-[1.85]">
          Join us for these upcoming services, concerts, and special choir events.
        </p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        {events.map((ev) => (
          <div
            key={ev.title}
            className="bg-white rounded-xl flex items-center gap-5
                       p-5 hover:shadow-[0_8px_28px_rgba(10,26,58,0.1)] transition-shadow duration-200"
          >
            {/* Date Badge */}
            <div className="min-w-[60px] bg-navy text-white rounded-lg py-3 px-2 text-center shrink-0">
              <strong className="font-playfair text-gold text-[1.6rem] block leading-none">
                {ev.day}
              </strong>
              <span className="text-[0.68rem] tracking-widest uppercase text-white/55 block mt-1">
                {ev.month}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-playfair text-navy text-[1rem] mb-1 leading-snug">
                {ev.title}
              </h4>
              <p className="text-text-muted text-[0.83rem] leading-snug">{ev.desc}</p>
            </div>

            {/* Tag */}
            <span className="shrink-0 bg-gold/10 text-amber-700 border border-gold/40
                             text-[0.68rem] tracking-wide uppercase px-3 py-1 rounded-full
                             hidden sm:inline-block">
              {ev.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}