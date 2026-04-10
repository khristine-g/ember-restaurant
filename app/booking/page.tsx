import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking-form"
import { Clock, MapPin, Phone } from "lucide-react"

export const metadata = {
  title: "Reservations | The Ember Room",
  description: "Book your table at The Ember Room. Experience exceptional dining in an intimate atmosphere.",
}

export default function BookingPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-serif text-4xl font-medium tracking-tight text-primary-foreground sm:text-5xl md:text-6xl">
              Reserve a Table
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
              Join us for an unforgettable dining experience. We look forward to welcoming you.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Info Cards */}
            <div className="space-y-6 lg:col-span-1">
              <div className="border border-border p-6">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-accent" />
                  <h3 className="font-serif text-lg font-medium">Hours</h3>
                </div>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p>Monday - Thursday: 5:00 PM - 10:00 PM</p>
                  <p>Friday - Saturday: 5:00 PM - 11:00 PM</p>
                  <p>Sunday: 4:00 PM - 9:00 PM</p>
                </div>
              </div>

              <div className="border border-border p-6">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <h3 className="font-serif text-lg font-medium">Location</h3>
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  <p>123 Culinary Street</p>
                  <p>Gourmet District</p>
                  <p>New York, NY 10001</p>
                </div>
              </div>

              <div className="border border-border p-6">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-accent" />
                  <h3 className="font-serif text-lg font-medium">Contact</h3>
                </div>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p>
                    <a href="tel:+15551234567" className="hover:text-foreground transition-colors">
                      (555) 123-4567
                    </a>
                  </p>
                  <p>
                    <a href="mailto:reservations@theemberroom.com" className="hover:text-foreground transition-colors">
                      reservations@theemberroom.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="bg-secondary p-6">
                <h3 className="font-serif text-lg font-medium">Private Events</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Planning a special celebration? Our private dining room accommodates up to 20 guests. 
                  Contact us for custom menus and exclusive experiences.
                </p>
              </div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="border border-border p-6 md:p-10">
                <h2 className="font-serif text-2xl font-medium mb-8">Make Your Reservation</h2>
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
