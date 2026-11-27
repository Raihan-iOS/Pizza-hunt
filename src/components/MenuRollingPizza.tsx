import { useEffect, useRef, useState } from "react"
import type { PizzaSize } from "@/data/content"
import { asset } from "@/lib/asset"

/** Full diameter scale by size — clip always shows exact half. */
const sizeScale: Record<PizzaSize, number> = {
  S: 0.82,
  M: 1.08,
  L: 1.28,
}

/** Sticky right-edge pizza — rolls like a wheel while the menu is scrolled. */
export function MenuRollingPizza({ size = "M" }: { size?: PizzaSize }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState(0)
  const [visible, setVisible] = useState(false)
  const scale = sizeScale[size]

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const section = track.closest("section")
    if (!section) return

    let raf = 0

    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight

      const entered = rect.top < vh * 0.72 && rect.bottom > vh * 0.25
      setVisible(entered)

      const progress = Math.max(0, -rect.top + vh * 0.2)
      setRotation(progress * 0.28)
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      ref={trackRef}
      className="menu-roll-track pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[min(28vw,16rem)] lg:block"
      aria-hidden
    >
      <div className="sticky top-[18vh] flex h-[64vh] items-center justify-end overflow-visible">
        <div
          className="menu-roll-stage"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? `translate3d(0, 0, 0) scale(${scale})`
              : `translate3d(100%, 0, 0) scale(${scale})`,
          }}
        >
          {/* Clip to exact left half — right half stays off-screen */}
          <div className="menu-roll-half">
            <div
              className="menu-roll-wheel"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <img
                src={asset("/menu/rolling-pizza.png")}
                alt=""
                draggable={false}
                className="menu-roll-img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
