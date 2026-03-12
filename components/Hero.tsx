import Image from 'next/image'
import { Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 overflow-hidden">
      <div className="relative h-[600px] md:h-[700px] w-full">
        <Image
          src="/hero-hotel.jpg"
          alt="Salama Hôtel - Vue d'ensemble"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex items-center justify-center pt-16">
        <div className="text-center text-white px-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Salama Hôtel
          </h1>
          <h2 className="text-xl md:text-2xl mb-6 text-balance opacity-95">
            Hôtel confortable et abordable à Mahajanga
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-xl mx-auto">
            Un hôtel moderne, calme et accueillant au cœur de Mahajanga
          </p>
          <a
            href="tel:+261341508186"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl"
          >
            <Phone className="w-5 h-5" />
            Appeler pour réserver
          </a>
        </div>
      </div>
    </section>
  )
}
