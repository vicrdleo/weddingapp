import { MessageCircle, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RsvpSectionProps {
  phoneNumber: string
  message?: string
  prefilledMessage?: string
  deadline?: string
}

export function RsvpSection({ phoneNumber, message, prefilledMessage, deadline }: RsvpSectionProps) {
  const cleanPhoneNumber = phoneNumber.replace(/\D/g, "")
  const encodedMessage = encodeURIComponent(prefilledMessage || "¡Hola! Me gustaría confirmar mi asistencia a su boda.")
  const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodedMessage}`

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Confirma tu Asistencia</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Confirmar Asistencia</h2>
        </div>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          {message || "Nos encantaría que nos acompañaras a celebrar. Por favor confirma tu asistencia enviándonos un mensaje por WhatsApp."}
        </p>

        <Button size="lg" className="bg-[#25D366] hover:bg-[#20BD5A] text-white" asChild>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5 mr-2" />
            Confirmar aquí
          </a>
        </Button>

        {deadline && (
          <p className="text-sm text-muted-foreground mt-6">
            Por favor confirma antes del {deadline}
          </p>
        )}
      </div>
    </section>
  )
}
