import { Star } from 'lucide-react'

const reviews = [
  {
    stars: 5,
    text: 'Un hôtel magnifique, bel et lux pour votre satisfaction',
    initial: 'R.',
  },
  {
    stars: 4,
    text: 'Très heureux de l\'ensemble : chambre, service et emplacement',
    initial: 'M.',
  },
  {
    stars: 5,
    text: 'Bien organisé, accueil chaleureux et prix abordable',
    initial: 'J.',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Avis de nos clients</h2>
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4,1/5</span>
            <span className="text-foreground/60">(16 avis)</span>
          </div>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Découvrez les retours positifs de nos clients satisfaits
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-card rounded-lg shadow-md p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/80 italic mb-4 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {review.initial}
                </div>
                <span className="text-foreground font-medium">Client {review.initial}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-foreground/70 text-lg">
            💡 Nous nous engageons à améliorer continuellement nos services pour votre satisfaction
          </p>
        </div>
      </div>
    </section>
  )
}
