import { useEffect, useMemo, useState } from "react"
import { reviews } from "@/data/content"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

type Review = (typeof reviews)[number]

function pickRandomTrio(excludeKeys: string[] = [], attempt = 0): Review[] {
  const pool = [...reviews]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  const next = pool.slice(0, 3)
  const key = next.map((r) => r.name).join("|")
  if (excludeKeys.includes(key) && attempt < 10) {
    return pickRandomTrio(excludeKeys, attempt + 1)
  }
  return next
}

function AnimatedWords({
  text,
  phase,
  baseDelay = 0,
}: {
  text: string
  phase: "in" | "out"
  baseDelay?: number
}) {
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text])

  return (
    <span className="review-words" aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${phase}-${i}-${word}`}
          className={cn("review-word", phase === "in" ? "is-in" : "is-out")}
          style={{
            animationDelay: `${baseDelay + i * 0.09}s`,
          }}
          aria-hidden
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  )
}

export function Reviews() {
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const [trio, setTrio] = useState<Review[]>(() => reviews.slice(0, 3))
  const [phase, setPhase] = useState<"in" | "out">("in")
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (!inView) return

    const id = window.setInterval(() => {
      setPhase("out")

      window.setTimeout(() => {
        setTrio((prev) => {
          const exclude = [prev.map((r) => r.name).join("|")]
          return pickRandomTrio(exclude)
        })
        setCycle((c) => c + 1)
        setPhase("in")
      }, 650)
    }, 3000)

    return () => window.clearInterval(id)
  }, [inView])

  return (
    <section id="reviews" ref={ref} className="section-pad border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-xs tracking-[0.24em] text-ember uppercase">
          From the hunters
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-wide uppercase md:text-5xl">
          Slices that earn loyalty
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {trio.map((review, index) => (
            <blockquote
              key={`${cycle}-${review.name}`}
              className="relative border-l-2 border-ember/70 pl-5"
            >
              <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
                “
                <AnimatedWords
                  text={review.quote}
                  phase={phase}
                  baseDelay={index * 0.06}
                />
                ”
              </p>
              <footer
                className={cn(
                  "mt-6 review-meta",
                  phase === "in" ? "is-in" : "is-out"
                )}
                style={{
                  animationDelay:
                    phase === "in"
                      ? `${index * 0.06 + review.quote.split(/\s+/).length * 0.09 * 0.35}s`
                      : "0s",
                }}
              >
                <cite className="not-italic">
                  <span className="font-display text-sm tracking-[0.12em] text-gold uppercase">
                    {review.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {review.detail}
                  </span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
