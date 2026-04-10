import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { MenuPreview } from "@/components/menu-preview"
import { Gallery } from "@/components/Gallery"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <MenuPreview />
      <Gallery />
      <CTASection />
      <Footer />
    </main>
  )
}
