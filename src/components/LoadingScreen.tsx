import { useEffect } from "react"
import { BrandLogo } from "@/components/BrandLogo"
import { useExperience } from "@/context/ExperienceContext"
import { Button } from "@/components/ui/button"
import { asset } from "@/lib/asset"

export function LoadingScreen() {
  const { entered, loading, progress, enterExperience } = useExperience()

  useEffect(() => {
    if (entered) {
      document.body.style.overflow = ""
      return
    }
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [entered])

  if (entered) return null

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0a0604] text-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${asset("/hero/poster.jpg")})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(12px) brightness(0.35)",
          transform: "scale(1.08)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/85" />
      <div className="ember-pulse pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-ember/25 blur-3xl" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        <BrandLogo size="lg" />
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-wide text-foreground uppercase sm:text-4xl">
          Loading the hunt
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Firing up the oven for your hunt…
        </p>

        <div className="mt-10 w-full">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-ember-glow transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-display text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {loading ? `${progress}%` : "Ready"}
          </p>
        </div>

        {!loading && (
          <>
            <Button
              type="button"
              size="lg"
              onClick={enterExperience}
              className="mt-10 px-10"
            >
              Enter
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              Video and sound start after you enter
            </p>
          </>
        )}
      </div>
    </div>
  )
}
