import { HeroSection } from "@/components/wedding/hero-section"
import { PhotoGallery } from "@/components/wedding/photo-gallery"
import { AgendaSection } from "@/components/wedding/agenda-section"
import { DressCodeSection } from "@/components/wedding/dress-code-section"
import { LocationsSection } from "@/components/wedding/locations-section"
import { GiftsSection } from "@/components/wedding/gifts-section"
import { RsvpSection } from "@/components/wedding/rsvp-section"
import { HotelsSection } from "@/components/wedding/hotels-section"
import { NoKidsSection } from "@/components/wedding/no-kids-section"
import { SongSection } from "@/components/wedding/song-section"

// Wedding configuration - customize these values
const weddingConfig = {
  bride: "Flor",
  groom: "Ricardo",
  date: new Date("2026-08-01T15:00:00"),
  phrase: "El amor nos ha traído hasta aquí, y queremos que seas parte del inicio de nuestro 'para siempre'",
  
  song: {
    title: "Estar contigo",
    artist: "Alex, Jorge y Lena",
    audioUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alex%2C%20Jorge%20y%20Lena%20-%20Estar%20Contigo%20%28Official%20Music%20Video%29-xUdrSZs1PLZaQobgjdhRobKSXjWckB.mp3",
  },

  photos: [
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%2854%29.JPG-h4GgLeHVN8R2o9q26OxqIGwt5wlrF6.jpeg", alt: "Flor y Ricardo junto a columnas clásicas" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%28170%29.JPG-l5rFJzfuxJ9rboR4YmdMbhmFk3T1C4.jpeg", alt: "Flor y Ricardo en la ciudad" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%2844%29.JPG-g3lqxu5SHLlR3VXoCPiSAQHlmEQFN0.jpeg", alt: "Flor y Ricardo caminando de la mano" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%2880%29.JPG-tzAzoaNNUBMtG87mZcxtv53Dc2Bj1V.jpeg", alt: "Flor y Ricardo en el campo" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%28120%29.JPG-AEtaNSa7nWmgxCyjcJInLh4nCpLUfI.jpeg", alt: "Flor y Ricardo en interior elegante" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%2887%29.JPG-GHqgY00KdBVtH2zzwTdtWRBNaUXhwa.jpeg", alt: "Flor y Ricardo en el jardín" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%28204%29.JPG-mG6siCr3JkYbsAjPbZxqGDODLQTtCU.jpeg", alt: "Flor y Ricardo tomados de la mano" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%2841%29.JPG-4TKrkHRGRWk029b01MzGDvM80YFQhG.jpeg", alt: "Flor y Ricardo con vista al lago" },
    { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/A%20%28134%29.JPG-zkL3mUsdWyo0GHz2emVQYFlj9Oylsz.jpeg", alt: "Flor y Ricardo conversando" },
  ],

  agenda: [
    {
      time: "15:00 hrs",
      title: "Iglesia",
      icon: "church" as const,
    },
    {
      time: "20:00 hrs",
      title: "Rompehielo",
      icon: "cocktail" as const,
    },
    {
      time: "21:00 hrs",
      title: "Recepción",
      icon: "sparkles" as const,
    },
    {
      time: "21:40 hrs",
      title: "Entrada de los novios",
      icon: "heart" as const,
    },
    {
      time: "21:45 hrs",
      title: "Vals",
      icon: "party" as const,
    },
    {
      time: "22:00 hrs",
      title: "Cena",
      icon: "dinner" as const,
    },
    {
      time: "00:00 hrs",
      title: "Brindis",
      icon: "toast" as const,
    },
  ],

  dressCode: {
    title: "Formal",
    description: "Te pedimos vestir de manera formal para acompañarnos en este día tan especial. Los caballeros pueden usar traje y las damas vestido largo o de cóctel.",
    suggestions: ["Vestido Largo", "Vestido de Cóctel", "Traje", "Corbata"],
  },

  locations: [
    {
      name: "Santuario de Guadalupe",
      type: "Ceremonia Religiosa",
      address: "Calle Matamoros 2253, Jardines del Santuario",
      time: "15:00 hrs",
      mapsUrl: "https://maps.google.com/?q=Santuario+de+Guadalupe+Chihuahua",
      description: "Por favor llega 15 minutos antes",
    },
    {
      name: "Hacienda El Mestizo",
      type: "Recepción",
      address: "Vialidad Los Nogales 1505, Rodolfo Fierro",
      time: "20:00 hrs",
      mapsUrl: "https://maps.google.com/?q=Hacienda+El+Mestizo+Chihuahua",
      description: "Te esperamos para celebrar",
    },
  ],

  hotels: [
    {
      name: "Four Points by Sheraton",
      location: "Chihuahua",
      mapsUrl: "https://maps.google.com/?q=Four+Points+by+Sheraton+Chihuahua",
    },
    {
      name: "Marriott Courtyard",
      location: "Chihuahua",
      mapsUrl: "https://maps.google.com/?q=Courtyard+by+Marriott+Chihuahua",
    },
    {
      name: "Hampton Inn",
      location: "Chihuahua",
      mapsUrl: "https://maps.google.com/?q=Hampton+Inn+Chihuahua",
    },
  ],

  gifts: {
    message: "Su presencia será nuestro mejor regalo. Pero si desean darnos algún obsequio, les dejamos estas opciones:",
    registryLinks: [
      { name: "Mesa de Regalos Amazon", url: "https://www.amazon.com.mx/wedding/guest-view/1CTXFYKCR4122" },
    ],
    bankDetails: {
      bankName: "BBVA",
      accountName: "FLOR FLORES DOMINGUEZ",
      accountNumber: "4152 3140 2654 0313",
      additionalInfo: "Por favor incluye tu nombre como referencia",
    },
  },

  rsvp: {
    phoneNumber: "+526142232956",
    deadline: "1 de Julio",
    message: "Por favor confirma tu asistencia antes del 1 de Julio enviándonos un mensaje por WhatsApp.",
    prefilledMessage: "¡Hola Flor y Ricardo! Confirmo mi asistencia a su boda el 1 de Agosto.",
  },

  noKids: {
    message: "Amamos a los niños, pero por razones de seguridad, nuestra boda será solo para adultos.",
  },

  closingMessage: "Esperamos contar con su presencia. ¡Muchas gracias!",
}

export default function WeddingPage() {
  return (
    <main className="min-h-screen">
      <HeroSection
        bride={weddingConfig.bride}
        groom={weddingConfig.groom}
        date={weddingConfig.date}
        phrase={weddingConfig.phrase}
      />

      <SongSection
        title={weddingConfig.song.title}
        artist={weddingConfig.song.artist}
        audioUrl={weddingConfig.song.audioUrl}
      />

      <PhotoGallery photos={weddingConfig.photos} />

      <LocationsSection locations={weddingConfig.locations} />

      <AgendaSection items={weddingConfig.agenda} />

      <DressCodeSection
        title={weddingConfig.dressCode.title}
        description={weddingConfig.dressCode.description}
        suggestions={weddingConfig.dressCode.suggestions}
      />

      <HotelsSection hotels={weddingConfig.hotels} />

      <GiftsSection
        message={weddingConfig.gifts.message}
        registryLinks={weddingConfig.gifts.registryLinks}
        bankDetails={weddingConfig.gifts.bankDetails}
      />

      <RsvpSection
        phoneNumber={weddingConfig.rsvp.phoneNumber}
        message={weddingConfig.rsvp.message}
        prefilledMessage={weddingConfig.rsvp.prefilledMessage}
        deadline={weddingConfig.rsvp.deadline}
      />

      <NoKidsSection message={weddingConfig.noKids.message} />

      <footer className="py-16 text-center bg-primary/5">
        <p className="font-cursive text-4xl md:text-5xl text-foreground mb-4">
          {weddingConfig.closingMessage}
        </p>
        <div className="w-24 h-px bg-primary mx-auto my-6" />
        <p className="font-cursive text-4xl text-primary">
          {weddingConfig.bride} & {weddingConfig.groom}
        </p>
        <p className="text-muted-foreground mt-2">
          01 de Agosto de 2026
        </p>
      </footer>
    </main>
  )
}
