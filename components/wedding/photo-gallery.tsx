"use client"

import Image from "next/image"
import { useState } from "react"
import { X } from "lucide-react"

interface PhotoGalleryProps {
  photos: {
    src: string
    alt: string
  }[]
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">Nuestra Historia</p>
          <h2 className="font-cursive text-5xl md:text-6xl text-foreground">Momentos Juntos</h2>
        </div>

        <div className="flex flex-col gap-3">
          {/* First photo: full width, tall */}
          {photos[0] && (
            <button
              onClick={() => setSelectedPhoto(0)}
              className="relative overflow-hidden rounded-xl w-full aspect-[4/3] group cursor-pointer"
            >
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
            </button>
          )}

          {/* Photos 1 & 2: two equal columns side by side */}
          {photos.length > 1 && (
            <div className="grid grid-cols-2 gap-3">
              {photos.slice(1, 3).map((photo, i) => (
                <button
                  key={i + 1}
                  onClick={() => setSelectedPhoto(i + 1)}
                  className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                </button>
              ))}
            </div>
          )}

          {/* Remaining photos: 2-column grid */}
          {photos.length > 3 && (
            <div className="grid grid-cols-2 gap-3">
              {photos.slice(3).map((photo, i) => (
                <button
                  key={i + 3}
                  onClick={() => setSelectedPhoto(i + 3)}
                  className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 text-background hover:text-background/80 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full">
            <Image
              src={photos[selectedPhoto].src}
              alt={photos[selectedPhoto].alt}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
