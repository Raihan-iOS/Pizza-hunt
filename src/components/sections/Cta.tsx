import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { brand } from "@/data/content"

export function Cta() {
  return (
    <section id="order" className="relative overflow-hidden px-5 pt-20 pb-6 md:px-8 md:pt-28 md:pb-8 lg:px-12">
      {/* Soft fade into footer coals */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0a0604]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10">
        <div className="absolute inset-0 bg-ember-glow opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,oklch(1_0_0_/_0.25),transparent_45%)]" />

        <div className="relative grid gap-10 p-8 md:grid-cols-[1.2fr_1fr] md:p-12 lg:p-16">
          <div>
            <p className="font-display text-xs tracking-[0.24em] text-primary-foreground/80 uppercase">
              Ready when you are
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-primary-foreground uppercase md:text-5xl">
              End the hunt. Order now.
            </h2>
            <p className="mt-4 max-w-md text-primary-foreground/85">
              Call, WhatsApp, or drop by Banani — free delivery over ৳799.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="border-transparent bg-[#0a0604] text-foreground shadow-none hover:bg-black hover:brightness-110"
              >
                <a href="#menu">Order from menu</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/45 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                <a href={brand.phoneHref}>Call {brand.phone}</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary-foreground/45 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                <a href={brand.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp Order
                </a>
              </Button>
            </div>
          </div>

          <div className="space-y-5 self-center text-primary-foreground">
            <div className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 opacity-80" />
              <div>
                <p className="font-display text-sm tracking-[0.14em] uppercase opacity-80">
                  Phone
                </p>
                <a href={brand.phoneHref} className="text-lg font-medium">
                  {brand.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 opacity-80" />
              <div>
                <p className="font-display text-sm tracking-[0.14em] uppercase opacity-80">
                  Address
                </p>
                <p className="text-lg font-medium">{brand.address}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 opacity-80" />
              <div>
                <p className="font-display text-sm tracking-[0.14em] uppercase opacity-80">
                  Hours
                </p>
                <p className="text-lg font-medium">{brand.hours}</p>
                <p className="mt-1 text-sm opacity-85">{brand.delivery}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
