import { asset } from "@/lib/asset"
import { cn } from "@/lib/utils"

type BrandLogoProps = {
  className?: string
  markClassName?: string
  showWordmark?: boolean
  size?: "sm" | "md" | "lg" | "hero"
}

const sizes = {
  sm: { mark: "size-9", word: "text-lg" },
  md: { mark: "size-12", word: "text-xl md:text-2xl" },
  lg: { mark: "size-14", word: "text-2xl md:text-3xl" },
  hero: { mark: "size-[4.5rem] md:size-20", word: "text-3xl md:text-4xl" },
}

export function BrandLogo({
  className,
  markClassName,
  showWordmark = true,
  size = "md",
}: BrandLogoProps) {
  const s = sizes[size]

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src={asset("/logo.png")}
        alt=""
        aria-hidden
        className={cn(
          s.mark,
          "shrink-0 rounded-full object-cover shadow-[0_0_24px_rgba(232,122,46,0.35)] ring-1 ring-gold/30",
          markClassName
        )}
      />
      {showWordmark && (
        <span
          className={cn(
            "font-display font-semibold tracking-[0.12em] text-foreground uppercase",
            s.word
          )}
        >
          Pizza <span className="text-gold">Hunt</span>
        </span>
      )}
    </span>
  )
}
