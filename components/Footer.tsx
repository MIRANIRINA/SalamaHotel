import { Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-2">Salama Hôtel</h2>
            <p className="text-background/80 mb-4">
              Votre hôtel 3 étoiles de confiance à Mahajanga, Madagascar
            </p>
            <p className="text-background/60 text-sm">
              © {new Date().getFullYear()} Salama Hôtel – Tous droits réservés
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contactez-nous</h3>
            <div className="space-y-3">
              <a
                href="tel:+261341508186"
                className="flex items-center gap-2 text-background/90 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+261 34 15 081 86</span>
              </a>
              <div className="flex items-start gap-2 text-background/90">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p>78P9+5R Majunga</p>
                  <p>Avenue de l&apos;Église</p>
                  <p>Mahajanga 401</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-background/80 hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#rooms" className="text-background/80 hover:text-white transition-colors">
                  Chambres
                </a>
              </li>
              <li>
                <a href="#services" className="text-background/80 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-background/80 hover:text-white transition-colors">
                  Avis
                </a>
              </li>
              <li>
                <a href="#location" className="text-background/80 hover:text-white transition-colors">
                  Localisation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="text-center text-background/60 text-sm">
            <p>Salama Hôtel – Mahajanga – Madagascar</p>
            <p className="mt-2">Hôtel 3 étoiles • Réservation par téléphone uniquement</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
