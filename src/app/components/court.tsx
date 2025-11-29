import { MapPin, Phone } from "lucide-react"

const courts = [
  {
    id: 1,
    name: "Shuttle Arena Sports Complex",
    location: "Salt Lake",
    address: "Sector 5, Salt Lake, Kolkata",
    phone: "9876543210",
  },
  {
    id: 2,
    name: "Victory Badminton Center",
    location: "Garia",
    address: "Garia Main Road, Kolkata",
    phone: "9123456780",
  },
  {
    id: 3,
    name: "Elite Badminton Club",
    location: "Dum Dum",
    address: "Near Dum Dum Metro Station, Kolkata",
    phone: "9988776655",
  },
  {
    id: 4,
    name: "Champions Badminton Hub",
    location: "Howrah",
    address: "Howrah Station Road, Howrah",
    phone: "8877665544",
  },
  {
    id: 5,
    name: "Smash Court Academy",
    location: "New Town",
    address: "Action Area 1, New Town, Kolkata",
    phone: "7766554433",
  },
]

export default function CourtsListing() {
  return (
    <section id="courts" className="py-16 px-4 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
            Available Courts Near You
          </h2>
          <p className="text-lg text-muted-foreground md:text-xl">
            Find the perfect badminton court and contact them directly
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courts.map((court) => (
            <div
              key={court.id}
              className="rounded-xl border bg-white p-6 shadow-md"
            >
              <h3 className="mb-4 text-xl font-semibold">{court.name}</h3>

              <div className="mb-6 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-red-500" />
                  <p className="text-sm">{court.address}</p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-red-500" />
                  <p className="text-sm">{court.phone}</p>
                </div>
              </div>

              <a
                href={`tel:${court.phone}`}
                className="block text-center bg-red-600 text-white py-2 rounded-lg font-semibold"
              >
                Contact Court
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
