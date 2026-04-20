import { Building2, MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Hotel {
  name: string
  location: string
  mapsUrl?: string
}

interface HotelsSectionProps {
  hotels: Hotel[]
}

export function HotelsSection({ hotels }: HotelsSectionProps) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Building2 className="w-8 h-8 text-primary" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Sugerencia de Hospedaje
          </p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Hoteles</h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Si vienes de fuera, te sugerimos estos hoteles cercanos a los lugares del evento.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <Building2 className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-cursive text-2xl md:text-3xl text-foreground mb-1">{hotel.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{hotel.location}</p>
              {hotel.mapsUrl && (
                <Button variant="outline" size="sm" asChild>
                  <a href={hotel.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="w-3 h-3 mr-2" />
                    Ver en Maps
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </a>
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
