import { Utensils, Wine, Clock } from "lucide-react"

const features = [
  {
    icon: Utensils,
    title: "Culinary Excellence",
    description: "Our executive chef curates seasonal menus featuring locally-sourced ingredients and innovative techniques.",
  },
  {
    icon: Wine,
    title: "Curated Wine Selection",
    description: "An extensive collection of fine wines from renowned vineyards, perfectly paired with each course.",
  },
  {
    icon: Clock,
    title: "Intimate Atmosphere",
    description: "Warm lighting, sophisticated decor, and attentive service create the perfect setting for any occasion.",
  },
]

export function Features() {
  return (
    <section className="py-24 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl text-balance">
            An Experience Beyond Dining
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Every detail is thoughtfully considered to create moments worth savoring.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center border border-border bg-background">
                <feature.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-medium">{feature.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
