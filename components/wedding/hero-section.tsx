import { Countdown } from "./countdown"

interface HeroSectionProps {
  bride: string
  groom: string
  date: Date
  phrase?: string
}

export function HeroSection({ bride, groom, date, phrase }: HeroSectionProps) {
  const formattedDate = date.toLocaleDateString("es-MX", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 opacity-20">
          <svg viewBox="0 0 200 200" className="w-full h-full text-primary">
            <path
              fill="currentColor"
              d="M100,10 Q140,50 180,100 Q140,150 100,190 Q60,150 20,100 Q60,50 100,10"
              opacity="0.3"
            />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 rotate-180">
          <svg viewBox="0 0 200 200" className="w-full h-full text-primary">
            <path
              fill="currentColor"
              d="M100,10 Q140,50 180,100 Q140,150 100,190 Q60,150 20,100 Q60,50 100,10"
              opacity="0.3"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {phrase && (
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground mb-8">
            {phrase}
          </p>
        )}

        <h1 className="font-cursive text-7xl md:text-9xl lg:text-[10rem] font-normal text-foreground mb-4 leading-tight">
          <span className="block">{bride}</span>
          <span className="text-4xl md:text-5xl lg:text-6xl text-primary my-2 block font-serif">&amp;</span>
          <span className="block">{groom}</span>
        </h1>

        <div className="my-12">
          <p className="text-lg md:text-xl text-muted-foreground mb-2">Nos casamos</p>
          <p className="font-serif text-2xl md:text-3xl text-foreground capitalize">{formattedDate}</p>
        </div>

        <div className="mt-16">
          <p className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Faltan...</p>
          <Countdown targetDate={date} />
        </div>
      </div>
    </section>
  )
}
