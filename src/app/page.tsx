"use client"

import HeroSection from "./components/hero"
import FeaturesSection from "./components/features"
import CourtsListing from "./components/court"
import ContactSection from "./components/contact"
import Footer from "./components/footer"

export default function Home() {
  return (
    <main className="bg-slate-50 text-black">
      <HeroSection />
      <FeaturesSection />
      <CourtsListing />
      <ContactSection />
      <Footer />
    </main>
  )
}


