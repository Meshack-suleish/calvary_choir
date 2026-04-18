import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import VideoSection from '@/components/VideoSection'
import About        from '@/components/About'
import QuickAccess  from '@/components/QuickAccess'
import Gallery      from '@/components/Gallery'
import Events       from '@/components/Events'
import JoinCTA      from '@/components/JoinCTA'
import Footer       from '@/components/Footer'

export const metadata = {
  title: 'Calvary Choir UDOM',
  description: 'Raising Our Voices in Praise & Worship — Seventh-day Adventist Church, University of Dodoma',
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoSection />
        <About />
        <QuickAccess />
        <Gallery />
        <Events />
        <JoinCTA />
      </main>
      <Footer />
    </>
  )
}