import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Rooms from '@/components/Rooms'
import Services from '@/components/Services'
import Reviews from '@/components/Reviews'
import Reservation from '@/components/Reservation'
import Location from '@/components/Location'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Rooms />
      <Services />
      <Reviews />
      <Reservation />
      <Location />
      <Footer />
    </main>
  )
}
