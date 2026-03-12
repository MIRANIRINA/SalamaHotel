import { Snowflake, Users, Wifi } from 'lucide-react'

const roomTypes = [
  {
    name: 'Chambre Standard',
    description: 'Confortable et spacieuse',
    features: ['Climatisation', 'Lit double/twin', 'Salle de bain privée'],
    icon: Users,
  },
  {
    name: 'Chambre Deluxe',
    description: 'Plus spacieuse avec équipements complémentaires',
    features: ['Climatisation', 'Cuisine intégrée', 'Balcon'],
    icon: Snowflake,
  },
  {
    name: 'Chambre Confort',
    description: 'Idéale pour les courts séjours',
    features: ['Climatisation', 'Lit confortable', 'Accès WiFi'],
    icon: Wifi,
  },
]

export default function Rooms() {
  return (
    <section id="rooms" className="py-16 md:py-24 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Nos Chambres</h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Découvrez notre sélection de chambres modernes et confortables, toutes climatisées et équipées des services essentiels.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {roomTypes.map((room) => {
            const Icon = room.icon
            return (
              <div
                key={room.name}
                className="bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{room.name}</h3>
                </div>

                <p className="text-foreground/70 mb-6">{room.description}</p>

                <ul className="space-y-3">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-foreground/80">
                      <span className="text-primary font-bold">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
