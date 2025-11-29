import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary">CourtFinder</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Find and book the best badminton courts near you. Stay active, stay fit, and enjoy the game.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="#home" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Features
              </Link>
              <Link href="#courts" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Courts
              </Link>
              <Link href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-foreground">Get in Touch</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <p>Email: info@courtfinder.com</p>
              <p>Phone: (555) 123-4567</p>
              <p>Address: 123 Sports Ave, City</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} CourtFinder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
