import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/room-modern.jpg"
              alt="Chambre Salama Hôtel"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 text-balance">
              À propos de Salama Hôtel
            </h2>
            <div className="space-y-4 text-foreground/90">
              <p className="text-lg leading-relaxed">
                Le Salama Hôtel est un hôtel 3 étoiles situé à Mahajanga, dans le quartier Bijoux Kati Mahabibo.
              </p>
              <p className="text-lg leading-relaxed">
                Il offre un cadre confortable, calme et accessible, idéal pour les voyageurs professionnels comme touristiques.
              </p>
              <p className="text-lg leading-relaxed">
                Apprécié pour son accueil chaleureux, son organisation irréprochable et son bon rapport qualité-prix, Salama Hôtel est votre meilleur choix à Mahajanga.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-8 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold text-2xl">✓</span>
                <span className="text-lg">Chambres climatisées modernes</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold text-2xl">✓</span>
                <span className="text-lg">Certaines chambres avec cuisine</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold text-2xl">✓</span>
                <span className="text-lg">Propreté et confort garantis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
