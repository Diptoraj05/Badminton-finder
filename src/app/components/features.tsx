import { MapPin, Clock, Shield } from "lucide-react"

export default function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: "Find Courts Nearby",
      description:
        "Discover badminton courts in your area with real-time availability and detailed information.",
    },
    {
      icon: Clock,
      title: "Instant Booking",
      description:
        "Book your court in seconds with our simple and fast booking system.",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Your bookings are protected with secure payments and guaranteed availability.",
    },
  ]

  return (
    <section className="w-full bg-background py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose Our Platform
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to find and book the perfect badminton court
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-white border rounded-xl p-6 shadow">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                  <Icon className="text-red-600" />
                </div>

                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
