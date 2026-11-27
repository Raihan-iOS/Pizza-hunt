import { useCallback, useRef, useState } from "react"
import { MenuRollingPizza } from "@/components/MenuRollingPizza"
import {
  PizzaCard,
  type PizzaPreviewReport,
} from "@/components/PizzaCard"
import { useCart } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { menuItems, type PizzaSize } from "@/data/content"

export function Menu() {
  const { setCartOpen, itemCount } = useCart()
  const [previewSize, setPreviewSize] = useState<PizzaSize>("M")
  const previews = useRef(
    new Map<string, { ratio: number; size: PizzaSize }>()
  )

  const handlePreview = useCallback((report: PizzaPreviewReport) => {
    previews.current.set(report.id, {
      ratio: report.ratio,
      size: report.size,
    })

    let bestSize: PizzaSize | null = null
    let bestRatio = 0

    for (const entry of previews.current.values()) {
      if (entry.ratio > bestRatio) {
        bestRatio = entry.ratio
        bestSize = entry.size
      }
    }

    if (bestSize && bestRatio > 0.08) {
      setPreviewSize(bestSize)
    }
  }, [])

  return (
    <section
      id="menu"
      className="section-pad relative overflow-x-clip border-t border-white/5"
    >
      <MenuRollingPizza size={previewSize} />

      <div className="relative z-10 mx-auto max-w-6xl lg:pr-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-xs tracking-[0.24em] text-ember uppercase">
              Signature pies
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide uppercase md:text-5xl">
              Menu worth hunting
            </h2>
            <p className="mt-4 text-muted-foreground">
              Pick a size — the pie rolls in and grows with your craving.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            className="w-fit border-white/20"
            onClick={() => setCartOpen(true)}
          >
            {itemCount > 0 ? `View cart (${itemCount})` : "Open cart"}
          </Button>
        </div>

        <div className="mt-6 md:mt-10">
          {menuItems.map((item, index) => (
            <PizzaCard
              key={item.id}
              item={item}
              index={index}
              onPreview={handlePreview}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
