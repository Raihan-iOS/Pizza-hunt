import { useState } from "react"
import { Menu, X } from "lucide-react"
import { CartButton } from "@/components/CartSheet"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandLogo } from "@/components/BrandLogo"
import { brand, navLinks } from "@/data/content"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.25rem] md:px-8">
        <a href="#top" className="inline-flex items-center" aria-label={brand.name}>
          <BrandLogo size="sm" />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <CartButton className="border-white/20 bg-black/20" />
          <Button asChild>
            <a href="#menu">Order Now</a>
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <CartButton className="border-white/20 bg-black/20" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)] border-white/10 bg-background">
              <SheetHeader>
                <SheetTitle>
                  <BrandLogo size="sm" />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4 px-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
                <Button asChild className="mt-4">
                  <a href="#menu" onClick={() => setOpen(false)}>
                    Order Now
                  </a>
                </Button>
                <button
                  type="button"
                  className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground"
                  onClick={() => setOpen(false)}
                >
                  <X className="size-4" /> Close
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
