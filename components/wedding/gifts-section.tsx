import { Gift, Heart, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GiftsSectionProps {
  message?: string
  registryLinks?: {
    name: string
    url: string
  }[]
  bankDetails?: {
    bankName?: string
    accountName?: string
    accountNumber?: string
    additionalInfo?: string
  }
}

export function GiftsSection({ message, registryLinks, bankDetails }: GiftsSectionProps) {
  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Sugerencia de Regalos</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Regalos</h2>
        </div>

        {message && (
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{message}</p>
        )}

        {registryLinks && registryLinks.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {registryLinks.map((link, index) => (
              <Button key={index} variant="outline" asChild>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <Heart className="w-4 h-4 mr-2" />
                  {link.name}
                  <ExternalLink className="w-3 h-3 ml-2" />
                </a>
              </Button>
            ))}
          </div>
        )}

        {bankDetails && (
          <div className="bg-card border border-border rounded-2xl p-8 mt-8">
            <h3 className="font-cursive text-3xl text-foreground mb-4">Transferencia Bancaria</h3>
            <div className="space-y-2 text-muted-foreground">
              {bankDetails.bankName && (
                <p><span className="font-medium text-foreground">Banco:</span> {bankDetails.bankName}</p>
              )}
              {bankDetails.accountName && (
                <p><span className="font-medium text-foreground">Nombre:</span> {bankDetails.accountName}</p>
              )}
              {bankDetails.accountNumber && (
                <p><span className="font-medium text-foreground">Número de Cuenta:</span> {bankDetails.accountNumber}</p>
              )}
              {bankDetails.additionalInfo && (
                <p className="text-sm mt-4">{bankDetails.additionalInfo}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
