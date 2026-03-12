import { Phone } from 'lucide-react'

export default function Reservation() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-lg shadow-lg p-8 md:p-12 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-primary" />
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🛎 Réservation par téléphone
          </h2>

          <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Pour garantir un service rapide et personnalisé, les réservations se font exclusivement par appel téléphonique.
          </p>

          <p className="text-foreground/70 mb-8">
            Nos équipes sont disponibles pour répondre à toutes vos questions et vous aider à organiser votre séjour.
          </p>

          <a
            href="tel:+261341508186"
            className="inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-10 py-4 rounded-lg font-bold text-xl hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl mb-6"
          >
            <Phone className="w-6 h-6" />
            +261 34 15 081 86
          </a>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-foreground font-semibold mb-2">Horaires de réservation :</p>
            <p className="text-foreground/70">
              Du lundi au dimanche • Consultez-nous pour connaître les horaires exactes
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
