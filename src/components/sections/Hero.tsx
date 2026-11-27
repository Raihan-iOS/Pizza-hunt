import { Volume2, VolumeX } from "lucide-react"
import { BrandLogo } from "@/components/BrandLogo"
import { Button } from "@/components/ui/button"
import { useExperience } from "@/context/ExperienceContext"
import { brand } from "@/data/content"
import { asset } from "@/lib/asset"

const VIDEO_SRC = asset("/hero/hero.mp4")
const POSTER_SRC = asset("/hero/poster.jpg")
const AUDIO_SRC = asset("/hero/soundtrack.mp3")

export function Hero() {
  const {
    hasVideo,
    soundOn,
    toggleSound,
    videoRef,
    audioRef,
  } = useExperience()

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden"
    >
      <div className="absolute inset-0">
        {hasVideo ? (
          <video
            ref={videoRef}
            className="h-full w-full scale-105 object-cover object-[72%_center]"
            muted
            loop
            playsInline
            preload="auto"
            poster={POSTER_SRC}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        ) : (
          <img
            src={POSTER_SRC}
            alt="Freshly baked Pizza Hunt pizza with a dramatic cheese pull"
            className="hero-media h-full w-full object-cover object-[72%_center]"
          />
        )}
        {/* Strong left reading zone so copy never fights the pizza */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent md:via-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full max-w-xl bg-gradient-to-r from-black/50 to-transparent md:max-w-2xl" />
      </div>

      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-16 md:px-8 md:pb-20">
          <div className="max-w-lg md:max-w-xl">
            <div className="reveal">
              <BrandLogo size="hero" />
            </div>
            <p className="reveal reveal-delay-1 mt-6 font-display text-xs tracking-[0.28em] text-ember uppercase md:text-sm">
              {brand.tagline}
            </p>
            <h1 className="reveal reveal-delay-1 mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-wide text-foreground uppercase sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              {brand.headline}
            </h1>
            <p className="reveal reveal-delay-2 mt-5 max-w-md text-base text-white/80 md:text-lg">
              {brand.support}
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#menu">Order Now</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#menu">View Menu</a>
              </Button>
              <Button
                type="button"
                size="icon-lg"
                variant="ghost"
                onClick={toggleSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? "Mute soundtrack" : "Play soundtrack"}
                className="border border-white/20 bg-black/45 text-foreground backdrop-blur-sm"
              >
                {soundOn ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
