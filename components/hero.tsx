import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-restaurant.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <h1 className="font-serif text-5xl font-medium tracking-tight text-primary-foreground sm:text-6xl md:text-7xl lg:text-8xl text-balance">
          the ember room
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 sm:text-xl leading-relaxed">
          Where culinary artistry meets timeless elegance. Experience an unforgettable 
          journey through flavors crafted with passion and precision.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/booking">
            <Button size="lg" variant="secondary" className="rounded-none px-8 py-6 text-base">
              Book a Table
            </Button>
          </Link>
          <Link href="/menu">
            <Button size="lg" variant="outline" className="rounded-none bg-primary-foreground/10 border-primary-foreground/30 px-8 py-6 text-base text-primary-foreground hover:bg-secondary-foreground/10 hover:text-primary-foreground">
              View Menu
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-primary-foreground/60">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="h-12 w-px bg-primary-foreground/30" />
        </div>
      </div>
    </section>
  )
}
