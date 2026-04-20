import { MapPin, Clock, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Location {
  name: string
  type: string
  address: string
  time?: string
  mapsUrl?: string
  description?: string
}

interface LocationsSectionProps {
  locations: Location[]
}

export function LocationsSection({ locations }: LocationsSectionProps) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Dónde y Cuándo</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Ubicaciones</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {locations.map((location, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <MapPin className="w-8 h-8 text-primary" />
              </div>

              <p className="text-sm uppercase tracking-widest text-primary mb-2">{location.type}</p>
              <h3 className="font-cursive text-3xl md:text-4xl text-foreground mb-4">{location.name}</h3>
              
              <p className="text-muted-foreground mb-4">{location.address}</p>

              {location.time && (
                <div className="flex items-center justify-center gap-2 text-foreground mb-4">
                  <Clock className="w-4 h-4" />
                  <span>{location.time}</span>
                </div>
              )}

              {location.description && (
                <p className="text-sm text-muted-foreground mb-6">{location.description}</p>
              )}

              {location.mapsUrl && (
                <Button variant="outline" asChild>
                  <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin className="w-4 h-4 mr-2" />
                    Ver ubicación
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
