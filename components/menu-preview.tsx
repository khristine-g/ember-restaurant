import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const dishes = [
  {
    name: "Seared Wagyu Tenderloin",
    description: "Truffle jus, pomme puree, seasonal vegetables",
    price: "$68",
    image: "/images/dish-1.jpg",
    category: "Main",
  },
  {
    name: "Pan-Roasted Halibut",
    description: "Saffron beurre blanc, heirloom tomatoes, capers",
    price: "$52",
    image: "/images/dish-2.jpg",
    category: "Seafood",
  },
  {
    name: "Wild Mushroom Risotto",
    description: "Porcini, chanterelle, aged parmesan, herb oil",
    price: "$34",
    image: "/images/dish-3.jpg",
    category: "Vegetarian",
  },
]

export function MenuPreview() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
              Our Signature Dishes
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
              A glimpse into our seasonal menu, crafted with the finest ingredients.
            </p>
          </div>
          <Link href="/menu">
            <Button variant="ghost" className="group gap-2">
              View Full Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {dishes.map((dish) => (
            <div key={dish.name} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-background/90 px-3 py-1 text-xs uppercase tracking-wider">
                    {dish.category}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-lg font-medium">{dish.name}</h3>
                  <span className="text-lg font-medium text-accent">{dish.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
