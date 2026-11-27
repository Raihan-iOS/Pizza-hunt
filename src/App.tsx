import { CartProvider } from "@/context/CartContext"
import { ExperienceProvider, useExperience } from "@/context/ExperienceContext"
import { CartSheet } from "@/components/CartSheet"
import { LoadingScreen } from "@/components/LoadingScreen"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { SiteSmoke } from "@/components/SiteSmoke"
import { Hero } from "@/components/sections/Hero"
import { Features } from "@/components/sections/Features"
import { Menu } from "@/components/sections/Menu"
import { Reviews } from "@/components/sections/Reviews"
import { Faq } from "@/components/sections/Faq"
import { Cta } from "@/components/sections/Cta"

function Site() {
  const { entered } = useExperience()

  return (
    <>
      <LoadingScreen />
      {entered && <SiteSmoke />}
      <div
        className={
          entered
            ? "relative z-10 min-h-svh opacity-100 transition-opacity duration-700"
            : "pointer-events-none relative z-10 min-h-svh opacity-0"
        }
        aria-hidden={!entered}
      >
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Menu />
          <Reviews />
          <Faq />
          <Cta />
        </main>
        <Footer />
        <CartSheet />
      </div>
    </>
  )
}

export default function App() {
  return (
    <ExperienceProvider>
      <CartProvider>
        <Site />
      </CartProvider>
    </ExperienceProvider>
  )
}
