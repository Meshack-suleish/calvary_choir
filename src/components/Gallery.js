
import Image from "next/image"
import imag1 from '../../public/images/img1.webp'
import imag2 from '../../public/images/img2.webp'
import imag3 from '../../public/images/img3.webp'
import imag4 from '../../public/images/img4.webp'
import imag5 from '../../public/images/img5.webp'

const tiles = [
  {
    src: imag1 ,
    alt: 'Choir performance on stage',
    label: 'Matching from the Stage',
    className: 'col-span-2 row-span-1',
  },
  {
    src: imag2 ,
    alt: 'Choir rehearsal',
    label: 'Sabbath Worship Service',
    className: 'col-span-1 row-span-1',
  },
  {
    src: imag3 ,
    alt: 'Concert performance',
    label: 'Performing in Concert',
    className: 'col-span-1 row-span-2',
  },
  {
    src: imag4 ,
    alt: 'Soloist performing',
    label: 'Soloist Feature',
    className: 'col-span-1 row-span-1',
  },
  {
    src: imag5 ,
    alt: 'Church choir singing',
    label: 'Video Recording Session',
    className: 'col-span-2 row-span-1',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24 px-6">
      <div className="text-center max-w-xl mx-auto mb-14">
        <p className="text-gold text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-2">
          Gallery
        </p>
        <h2 className="font-playfair text-navy text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.25]">
          Moments of Grace
        </h2>
        <p className="text-text-muted mt-3 leading-[1.85]">
          A glimpse into our performances, rehearsals, and worship together throughout the year.
        </p>
      </div>

      {/* Desktop Mosaic Grid */}
      <div className="hidden md:grid max-w-5xl mx-auto gap-3"
           style={{ gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: '220px 220px' }}>
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className={`relative overflow-hidden rounded-xl group ${tile.className}`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/75 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300
                            flex items-end p-4">
              <span className="text-white text-[0.82rem] tracking-wide">{tile.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Simple Grid */}
      <div className="md:hidden grid grid-cols-2 gap-3 max-w-lg mx-auto">
        {tiles.map((tile) => (
          <div key={tile.label} className="relative overflow-hidden rounded-xl group h-44">
            <Image
              src={tile.src}
              alt={tile.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/75 to-transparent
                            opacity-0 group-hover:opacity-100 transition-opacity duration-300
                            flex items-end p-3">
              <span className="text-white text-[0.75rem]">{tile.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}