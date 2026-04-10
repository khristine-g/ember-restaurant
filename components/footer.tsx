import Link from "next/link"

const navigation = {
  main: [
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Reservations", href: "/booking" },
  ],
  hours: [
    { day: "Monday - Thursday", time: "5:00 PM - 10:00 PM" },
    { day: "Friday - Saturday", time: "5:00 PM - 11:00 PM" },
    { day: "Sunday", time: "4:00 PM - 9:00 PM" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-medium tracking-tight">The Ember Room</h3>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              An intimate dining experience where culinary artistry meets warm hospitality. 
              Every dish tells a story of passion and craftsmanship.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Navigation</h4>
            <ul className="mt-4 space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider">Hours</h4>
            <ul className="mt-4 space-y-3">
              {navigation.hours.map((item) => (
                <li key={item.day} className="text-sm">
                  <span className="text-primary-foreground/70">{item.day}</span>
                  <br />
                  <span className="text-primary-foreground">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-primary-foreground/60">
              123 Culinary Street, Gourmet District
            </p>
            <p className="text-sm text-primary-foreground/60">
              &copy; {new Date().getFullYear()} The Ember Room. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
