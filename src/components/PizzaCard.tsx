import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/context/CartContext"
import { useInView } from "@/hooks/useInView"
import {
  formatTaka,
  pizzaSizes,
  priceForSize,
  type MenuItem,
  type PizzaSize,
} from "@/data/content"
import { cn } from "@/lib/utils"

export type PizzaPreviewReport = {
  id: string
  ratio: number
  size: PizzaSize
}

export function PizzaCard({
  item,
  index = 0,
  onPreview,
}: {
  item: MenuItem
  index?: number
  onPreview?: (report: PizzaPreviewReport) => void
}) {
  const { addItem } = useCart()
  const { ref, inView } = useInView<HTMLElement>(0.2)
  const [size, setSize] = useState<PizzaSize>("M")
  const sizeRef = useRef(size)
  const ratioRef = useRef(0)
  const active = pizzaSizes.find((s) => s.id === size)!
  const price = priceForSize(item.basePrice, size)

  sizeRef.current = size

  useEffect(() => {
    const node = ref.current
    if (!node || !onPreview) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.isIntersecting ? entry.intersectionRatio : 0
        ratioRef.current = ratio
        onPreview({ id: item.id, ratio, size: sizeRef.current })
      },
      {
        threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
        rootMargin: "-18% 0px -28% 0px",
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [item.id, onPreview, ref])

  const pickSize = (next: PizzaSize) => {
    setSize(next)
    // Clicking size always drives the wheel, even if another card is nearby
    onPreview?.({
      id: item.id,
      ratio: Math.max(ratioRef.current, 0.99),
      size: next,
    })
  }

  return (
    <article
      ref={ref}
      className={cn(
        "relative isolate overflow-hidden border-b border-white/10 py-12 md:py-16",
        index === 0 && "border-t border-white/10"
      )}
    >
      {/* Always: pizza LEFT, text RIGHT */}
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-14">
        {/* Image — left */}
        <div className="relative flex min-h-[16rem] items-center justify-center overflow-hidden md:min-h-[20rem] md:justify-start">
          <div className={cn("pizza-showcase", inView && "is-visible")}>
            <div className="pizza-showcase-glow" aria-hidden />
            <div
              className="pizza-showcase-frame"
              style={{ ["--pizza-scale" as string]: String(active.scale) }}
            >
              <img
                key={size}
                src={item.image}
                alt={item.name}
                className="pizza-showcase-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Text — right */}
        <div className="min-w-0">
          <p className="font-display text-sm tracking-[0.2em] text-gold">
            {formatTaka(price)}
          </p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-wide uppercase md:text-4xl lg:text-5xl">
            {item.name}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            {item.description}
          </p>

          <div className="mt-7">
            <p className="font-display text-[0.7rem] tracking-[0.22em] text-muted-foreground uppercase">
              Size
            </p>
            <div
              className="mt-3 inline-flex rounded-full border border-white/15 bg-black/30 p-1"
              role="group"
              aria-label={`${item.name} size`}
            >
              {pizzaSizes.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => pickSize(option.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                    size === option.id
                      ? "bg-ember-glow text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            className="mt-7 px-7"
            onClick={() =>
              addItem({
                pizzaId: item.id,
                name: item.name,
                image: item.image,
                size,
                unitPrice: price,
              })
            }
          >
            Add to cart — {formatTaka(price)}
          </Button>
        </div>
      </div>
    </article>
  )
}
