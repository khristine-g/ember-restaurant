import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/cta-background.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-primary-foreground sm:text-4xl md:text-5xl text-balance">
          Reserve Your Experience
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 leading-relaxed">
          Join us for an evening of exceptional cuisine and warm hospitality. 
          We look forward to welcoming you.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/booking">
            <Button size="lg" variant="secondary" className="rounded-none px-10 py-6 text-base">
              Make a Reservation
            </Button>
          </Link>
          <div className="text-primary-foreground/70">
            <span className="text-sm">or call us at </span>
            <a href="tel:+15551234567" className="text-primary-foreground hover:underline">
              (+254) 729862854
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
