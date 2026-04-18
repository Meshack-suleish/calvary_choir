import Image from 'next/image'
import img from '../../public/images/img8.webp'


export default function About() {

  const image1 = img;
  return (
    <section id="about" className="bg-navy py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative">
          <Image
            src={image1}
            alt="Calvary Choir UDOM rehearsing"
            loading="lazy"
            className="w-full rounded-xl object-cover aspect-[4/3] shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
          />
          {/* Badge */}
          <div className="absolute -bottom-4 -right-2 md:-right-5 bg-gold text-navy
                          px-5 py-4 rounded-xl shadow-xl text-center font-playfair">
            <strong className="text-[2.2rem] block leading-none">2017</strong>
            <span className="text-[0.68rem] tracking-widest uppercase block mt-1">Founded</span>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="text-gold text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-2">
            Our Story
          </p>
          <h2 className="font-playfair text-white leading-[1.25] mb-5
                         text-[clamp(1.8rem,3vw,2.4rem)]">
            A Ministry Born from a Love of Sacred Song
          </h2>
          <p className="text-white/70 leading-[1.9] mb-4">
            Calvary Choir UDOM was founded with a simple mission: to use music as a vehicle
            for worship, evangelism, and community building within the Seventh-day Adventist
            faith at the University of Dodoma.
          </p>
          <p className="text-white/70 leading-[1.9] mb-8">
            We are a diverse group of believers whose voices — soprano, alto, tenor, and bass
            — come together each Sabbath to offer a musical offering to the Lord and to
            minister to the hearts of those in the congregation.
          </p>

          {/* Values */}
          {/* <div className="flex flex-wrap gap-3 mb-8">
            {values.map((v) => (
              <span
                key={v}
                className="flex items-center gap-2 text-gold text-[0.83rem]"
              >
                <span className="text-[0.52rem]">✦</span>
                {v}
              </span>
            ))}
          </div> */}

          <a
            href="#join"
            className="inline-block bg-gold text-navy font-bold text-[0.85rem]
                       tracking-[0.08em] uppercase px-7 py-3 rounded
                       hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-200"
          >
            Become a Member
          </a>
        </div>
      </div>
    </section>
  )
}