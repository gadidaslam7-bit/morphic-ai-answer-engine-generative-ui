import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-red-600/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold mb-4">
              <span className="text-red-600">SEAT</span>
              <span className="text-white ml-2">Morocco</span>
            </div>
            <p className="text-gray-400 mb-4">
              Experience the passion for driving with Seat Morocco. Discover our range of innovative vehicles designed for the modern driver.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/seat-morocco" className="text-gray-400 hover:text-red-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/seat-morocco/models" className="text-gray-400 hover:text-red-600 transition-colors">
                  Models
                </Link>
              </li>
              <li>
                <Link href="/seat-morocco/services" className="text-gray-400 hover:text-red-600 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/seat-morocco/contact" className="text-gray-400 hover:text-red-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Casablanca, Morocco</li>
              <li>+212 5XX-XXXXXX</li>
              <li>info@seatmorocco.ma</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-600/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Seat Morocco. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
