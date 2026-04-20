interface DressCodeSectionProps {
  title?: string
  description: string
  suggestions?: string[]
  colors?: string[]
}

export function DressCodeSection({
  title = "Dress Code",
  description,
  suggestions,
  colors,
}: DressCodeSectionProps) {
  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Código de Vestimenta</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">{title}</h2>
        </div>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{description}</p>

        {suggestions && suggestions.length > 0 && (
          <div className="mb-8">
            <h3 className="font-cursive text-3xl text-foreground mb-4">Sugerencias</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((suggestion, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-card border border-border rounded-full text-sm text-foreground"
                >
                  {suggestion}
                </span>
              ))}
            </div>
          </div>
        )}

        {colors && colors.length > 0 && (
          <div>
            <h3 className="font-serif text-xl text-foreground mb-4">Paleta de Colores Sugerida</h3>
            <div className="flex justify-center gap-4">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-border shadow-sm"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
