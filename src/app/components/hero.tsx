"use client"

import { useState } from "react"
import { MapPin, Search } from "lucide-react"

export default function HeroSection() {
  const [location, setLocation] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Searching courts near: ${location}`)
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-sky-50">

      {/* ✅ SEARCH BAR */}
      <form
        onSubmit={handleSearch}
        className="flex items-center gap-4 mb-16 w-full max-w-2xl"
      >
        <div className="relative flex-1">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-600" />
          <input
            type="text"
            placeholder="Enter your location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-300 outline-none focus:ring-2 focus:ring-pink-500 bg-white"
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-pink-600 text-white hover:bg-pink-700 transition"
        >
          <Search size={18} /> Search
        </button>
      </form>

      {/* ✅ MAIN HEADING */}
      <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight">
        Enjoy The{" "}
        <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-transparent bg-clip-text">
          Game
        </span>
      </h1>

      <p className="mt-4 text-2xl text-gray-700">
        And Stay Fit
      </p>

      <p className="mt-6 text-gray-600 max-w-2xl text-lg">
        Find badminton courts near you and book your next game with ease
      </p>

      {/* ✅ CTA BUTTON */}
      <button className="mt-10 px-10 py-4 rounded-full text-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition shadow-md">
        Explore Courts
      </button>

      {/* ✅ STATS ROW */}
      <div className="mt-20 grid grid-cols-3 gap-20">
        <div>
          <h3 className="text-4xl font-bold text-pink-600">500+</h3>
          <p className="mt-2 text-gray-600">Courts Listed</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold text-red-600">10K+</h3>
          <p className="mt-2 text-gray-600">Active Players</p>
        </div>

        <div>
          <h3 className="text-4xl font-bold text-indigo-700">24/7</h3>
          <p className="mt-2 text-gray-600">Bookings Open</p>
        </div>
      </div>

    </section>
  )
}
