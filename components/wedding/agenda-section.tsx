import { Clock, Church, UtensilsCrossed, Music, Camera, Wine, Heart, Sparkles, GlassWater } from "lucide-react"

interface AgendaItem {
  time: string
  title: string
  description?: string
  icon: "clock" | "church" | "dinner" | "party" | "photo" | "cocktail" | "heart" | "sparkles" | "toast"
}

interface AgendaSectionProps {
  items: AgendaItem[]
}

const iconMap = {
  clock: Clock,
  church: Church,
  dinner: UtensilsCrossed,
  party: Music,
  photo: Camera,
  cocktail: Wine,
  heart: Heart,
  sparkles: Sparkles,
  toast: GlassWater,
}

export function AgendaSection({ items }: AgendaSectionProps) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">El Gran Día</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Itinerario de Actividades</h2>
        </div>

        <div className="flex flex-col items-center">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon]
            const isEven = index % 2 === 0
            const isLast = index === items.length - 1

            return (
              <div key={index} className="flex flex-col items-center w-full">
                {/* Timeline row with icon and text */}
                <div className="relative flex items-center w-full">
                  {/* Left side - text when even */}
                  <div className="flex-1 flex justify-end pr-4 md:pr-8">
                    {isEven && (
                      <div className="text-right">
                        <h3 className="font-cursive text-xl md:text-3xl text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground text-sm md:text-lg">{item.time}</p>
                      </div>
                    )}
                  </div>

                  {/* Center icon */}
                  <div className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                  </div>

                  {/* Right side - text when odd */}
                  <div className="flex-1 flex justify-start pl-4 md:pl-8">
                    {!isEven && (
                      <div className="text-left">
                        <h3 className="font-cursive text-xl md:text-3xl text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground text-sm md:text-lg">{item.time}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Vertical line connecting to next item */}
                {!isLast && (
                  <div className="w-px h-8 md:h-12 bg-primary/30" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
