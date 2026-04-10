import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { menuCategories } from "@/lib/menu-data"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export const metadata = {
  title: "Menu | The Ember Room",
  description: "Explore our seasonal menu featuring locally-sourced ingredients and innovative culinary techniques.",
}

export default function MenuPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-medium tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
              Our Menu
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Seasonal dishes crafted with passion, featuring the finest local and imported ingredients.
            </p>
          </div>
        </div>
      </section>

      {/* Menu Sections */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {/* Navigation */}
          <nav className="mb-12 flex flex-wrap justify-center gap-4">
            {menuCategories.map((category) => (
              <a
                key={category.name}
                href={`#${category.name.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {category.name}
              </a>
            ))}
          </nav>

          {/* Categories */}
          <div className="space-y-16">
            {menuCategories.map((category) => (
              <div key={category.name} id={category.name.toLowerCase().replace(" ", "-")}>
                <div className="mb-8 text-center">
                  <h2 className="font-serif text-2xl font-medium tracking-tight sm:text-3xl">
                    {category.name}
                  </h2>
                  {category.description && (
                    <p className="mt-2 text-muted-foreground">{category.description}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex gap-4 border border-border p-4 transition-shadow hover:shadow-md"
                    >
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-muted">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="96px"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-2">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-base font-medium leading-tight">{item.name}</h3>
                            <span className="shrink-0 text-base font-semibold text-accent">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        {item.dietary && item.dietary.length > 0 && (
                          <div className="flex gap-1 flex-wrap">
                            {item.dietary.map((diet) => (
                              <Badge key={diet} variant="outline" className="text-xs uppercase">
                                {diet === "vegetarian" ? "V" : diet === "gluten-free" ? "GF" : diet}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Dietary Legend */}
          <div className="mt-16 border-t border-border pt-8">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">V</Badge>
                Vegetarian
              </span>
              <span className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">GF</Badge>
                Gluten-Free
              </span>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Please inform your server of any allergies or dietary restrictions.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">Ready to experience our cuisine?</p>
            <Link href="/booking">
              <Button size="lg" className="rounded-none px-8">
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
