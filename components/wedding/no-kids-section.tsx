import { Baby } from "lucide-react"

interface NoKidsSectionProps {
  message?: string
}

export function NoKidsSection({ message }: NoKidsSectionProps) {
  return (
    <section className="py-16 px-4 bg-secondary">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-6">
          <Baby className="w-7 h-7 text-primary" />
        </div>
        <h3 className="font-cursive text-3xl md:text-4xl text-foreground mb-4">Sin niños</h3>
        <p className="text-muted-foreground leading-relaxed">
          {message || "Amamos a los niños, pero por razones de seguridad, nuestra boda será solo para adultos."}
        </p>
      </div>
    </section>
  )
}
