export default function JoinCTA() {
  return (
    <section
      id="join"
      className="relative bg-navy py-24 px-6 text-center overflow-hidden"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&auto=format&fit=crop&q=60')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Decorative ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[500px] h-[500px] rounded-full border border-gold/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[700px] h-[700px] rounded-full border border-gold/5 pointer-events-none" />

      <div className="relative z-10 max-w-lg mx-auto">
        <p className="text-gold text-[0.7rem] tracking-[0.2em] uppercase font-bold mb-3">
          Join Our Family
        </p>
        <h2 className="font-playfair text-white text-[clamp(2rem,4vw,3rem)] leading-[1.2] mb-4">
          Your Voice Belongs With Ours
        </h2>
        <p className="text-white/65 leading-[1.85] mb-10">
          Whether you are an experienced singer or someone who simply loves to worship
          through music, we would love to have you. Come as you are — God will do the rest.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#"
            className="bg-gold text-navy font-bold text-[0.9rem] tracking-[0.08em]
                       uppercase px-9 py-4 rounded hover:bg-gold-light
                       hover:-translate-y-1 transition-all duration-200"
          >
            Get in Touch
          </a>
          <a
            href="#"
            className="border-2 border-white/35 text-white text-[0.9rem] tracking-[0.08em]
                       uppercase px-9 py-4 rounded hover:border-gold hover:text-gold
                       hover:-translate-y-1 transition-all duration-200"
          >
            Call Us
          </a>
        </div>
      </div>
    </section>
  )
}