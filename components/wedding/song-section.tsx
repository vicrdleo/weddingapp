"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Music } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SongSectionProps {
  title: string
  artist: string
  audioUrl: string
}

export function SongSection({ title, artist, audioUrl }: SongSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Try to autoplay when component mounts
    const tryAutoplay = async () => {
      try {
        audio.volume = 0.5
        await audio.play()
        setIsPlaying(true)
        setHasInteracted(true)
      } catch {
        // Autoplay was blocked, user needs to interact
        setIsPlaying(false)
      }
    }

    tryAutoplay()

    // Handle audio ending
    const handleEnded = () => {
      audio.currentTime = 0
      audio.play()
    }

    audio.addEventListener("ended", handleEnded)
    return () => audio.removeEventListener("ended", handleEnded)
  }, [])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    setHasInteracted(true)

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }

  return (
    <section className="py-12 px-4 bg-secondary">
      <div className="max-w-xl mx-auto text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <Music className="w-5 h-5 text-primary" />
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
              {!hasInteracted ? "Dale play a nuestra canción" : isPlaying ? "Reproduciendo..." : "En pausa"}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className={`w-14 h-14 rounded-full border-2 transition-all duration-300 ${
                isPlaying 
                  ? "border-primary bg-primary text-primary-foreground animate-pulse" 
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              }`}
              onClick={togglePlay}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6 ml-0.5" />
              )}
            </Button>
            
            <div className="text-left">
              <p className="font-cursive text-2xl md:text-3xl text-foreground">{title}</p>
              <p className="text-sm text-muted-foreground">{artist}</p>
            </div>
          </div>
        </div>

        <audio ref={audioRef} src={audioUrl} preload="auto" loop />
      </div>
    </section>
  )
}
