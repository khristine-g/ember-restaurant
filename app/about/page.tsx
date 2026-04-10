import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "About | The Ember Room",
  description: "Discover the story behind The Ember Room - our passion for culinary excellence and warm hospitality.",
}

export default function AboutPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-medium tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
              Our Story
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              A passion for exceptional cuisine and memorable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <Image
                src="/images/about-chef.jpg"
                alt="Executive Chef in the kitchen"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Where Passion Meets Craft
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The Ember Room was born from a simple belief: that exceptional dining is about more 
                  than just food. It&apos;s about creating moments that linger long after the last bite.
                </p>
                <p>
                  Founded in 2018 by Executive Chef Michael Brennan, our restaurant draws inspiration 
                  from the warmth of gathering around a fire — that primal comfort of shared meals 
                  and meaningful conversations.
                </p>
                <p>
                  Every dish that leaves our kitchen carries the dedication of our team, the quality 
                  of carefully sourced ingredients, and the creativity that comes from years of 
                  culinary exploration across Europe and Asia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Our Philosophy
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We believe in honoring ingredients at their peak. Our menu evolves with the seasons, 
                  reflecting what&apos;s freshest and most flavorful at any given moment.
                </p>
                <p>
                  We partner with local farmers, fishermen, and artisan producers who share our 
                  commitment to quality and sustainability. These relationships allow us to bring 
                  you dishes that tell a story of place and craft.
                </p>
                <p>
                  From the first greeting to the final farewell, every interaction is guided by 
                  genuine hospitality. We want you to feel not like a guest, but like family 
                  gathering for a special occasion.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-muted order-1 lg:order-2">
              <Image
                src="/images/about-interior.jpg"
                alt="Restaurant interior with warm lighting"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
              The Team
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              The passionate individuals who bring The Ember Room to life every day.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="text-center">
              <div className="relative aspect-square overflow-hidden bg-muted mx-auto w-48">
                <Image
                  src="/images/team-chef.jpg"
                  alt="Executive Chef Michael Brennan"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 font-serif text-xl font-medium">Michael Brennan</h3>
              <p className="text-sm text-accent">Executive Chef & Founder</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                With 20 years of experience in Michelin-starred kitchens across Paris and Tokyo, 
                Michael brings a global perspective to seasonal American cuisine.
              </p>
            </div>

            <div className="text-center">
              <div className="relative aspect-square overflow-hidden bg-muted mx-auto w-48">
                <Image
                  src="/images/team-sommelier.jpg"
                  alt="Head Sommelier Sarah Chen"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 font-serif text-xl font-medium">Sarah Chen</h3>
              <p className="text-sm text-accent">Head Sommelier</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                A certified Master Sommelier, Sarah curates our wine program with selections 
                from both renowned estates and emerging producers.
              </p>
            </div>

            <div className="text-center">
              <div className="relative aspect-square overflow-hidden bg-muted mx-auto w-48">
                <Image
                  src="/images/team-pastry.jpg"
                  alt="Pastry Chef Elena Moretti"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 font-serif text-xl font-medium">Elena Moretti</h3>
              <p className="text-sm text-accent">Pastry Chef</p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Trained in Italy and France, Elena creates desserts that balance tradition 
                with innovation, always with an eye for artistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-primary-foreground sm:text-4xl">
            Experience The Ember Room
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
            We invite you to join us for an evening of exceptional cuisine, 
            warm hospitality, and moments worth savoring.
          </p>
          <div className="mt-10">
            <Link href="/booking">
              <Button size="lg" variant="secondary" className="rounded-none px-10 py-6 text-base">
                Make a Reservation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
