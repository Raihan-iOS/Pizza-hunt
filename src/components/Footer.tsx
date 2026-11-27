import { BrandLogo } from "@/components/BrandLogo"
import { brand, navLinks } from "@/data/content"
import { asset } from "@/lib/asset"

export function Footer() {
  return (
    <footer className="footer-charcoal relative isolate overflow-hidden">
      {/* Charcoal + fire — fades up into the page (no hard line) */}
      <div className="absolute inset-0" aria-hidden>
        <img
          src={asset("/footer-charcoal.jpg")}
          alt=""
          className="h-full w-full object-cover object-[center_75%] opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-[#0a0604]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0604] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/45" />
      </div>

      <div className="footer-ember footer-ember-1 absolute -bottom-10 left-[5%] h-48 w-48 rounded-full" aria-hidden />
      <div className="footer-ember footer-ember-2 absolute -bottom-16 right-[8%] h-64 w-64 rounded-full" aria-hidden />
      <div className="footer-ember footer-ember-3 absolute bottom-0 left-1/2 h-36 w-[36rem] -translate-x-1/2 rounded-full" aria-hidden />
      <div className="footer-sparks absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-8 px-5 pt-10 pb-16 md:px-8 md:pt-12 md:pb-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <BrandLogo size="md" />
            <p className="mt-3 max-w-xs text-sm text-white/80">
              {brand.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-white/75">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <a href="#order" className="transition-colors hover:text-gold">
              Order
            </a>
            <a
              href={brand.facebook}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-gold"
            >
              Facebook
            </a>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="flex flex-col gap-2 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>{brand.address}</p>
          <p>© {new Date().getFullYear()} Pizza Hunt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
