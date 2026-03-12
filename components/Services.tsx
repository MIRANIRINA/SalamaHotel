import { Wifi, Waves, Snowflake, UtensilsCrossed, Car, Dumbbell } from 'lucide-react'

const services = [
  { name: 'Wi-Fi gratuit', icon: Wifi, description: 'Connexion Internet haute vitesse' },
  { name: 'Piscine', icon: Waves, description: 'Piscine rafraîchissante' },
  { name: 'Climatisation', icon: Snowflake, description: 'Confort toute l\'année' },
  { name: 'Cuisine', icon: UtensilsCrossed, description: 'Dans certaines chambres' },
  { name: 'Navette aéroport', icon: Car, description: 'Transport disponible' },
  { name: 'Centre de fitness', icon: Dumbbell, description: 'Équipements modernes' },
]

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Services & Équipements</h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Profitez de nos services modernes et de nos équipements de qualité pour un séjour agréable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.name}
                className="bg-card rounded-lg shadow-md p-8 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{service.name}</h3>
                <p className="text-foreground/70">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
