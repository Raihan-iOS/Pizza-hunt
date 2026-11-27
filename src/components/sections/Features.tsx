import { features } from "@/data/content"

export function Features() {
  return (
    <section id="features" className="section-pad border-t border-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-display text-xs tracking-[0.24em] text-ember uppercase">
            Why Pizza Hunt
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide uppercase md:text-5xl">
            Built for the craving chase
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            We solve the late-night hunger gap with oven-hot pizza, punchy
            toppings, and delivery that does not leave you waiting cold.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article key={feature.title} className="group">
              <span className="font-display text-sm tracking-[0.2em] text-gold/80">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-wide uppercase">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {feature.description}
              </p>
              <div className="mt-6 h-px w-12 bg-ember/70 transition-all group-hover:w-20" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
