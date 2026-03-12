'use client'

import { MapPin } from 'lucide-react'

export default function Location() {
  return (
    <section id="location" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Localisation</h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Situé à Mahajanga, à proximité des zones touristiques, commerces et transports
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className="rounded-lg overflow-hidden shadow-lg h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7519408929487!2d44.40451!3d-15.62385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f5f1234567890%3A0x1234567890abcdef!2sSalama%20Hotel!5e0!3m2!1sfr!2smg!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-card rounded-lg p-8 shadow-md">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-2">Adresse</h3>
                  <p className="text-foreground/80">
                    78P9+5R Majunga<br />
                    Avenue de l&apos;Église<br />
                    Mahajanga 401, Madagascar
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-6 h-6 flex items-center justify-center text-primary font-bold flex-shrink-0 mt-1">
                  📍
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">Quartier</h3>
                  <p className="text-foreground/80">
                    Bijoux Kati Mahabibo, Mahajanga
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-md">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-6 h-6 flex items-center justify-center text-primary font-bold flex-shrink-0 mt-1">
                  ℹ️
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">À proximité</h3>
                  <p className="text-foreground/80">
                    Zones touristiques • Commerces • Restaurants • Transports
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
