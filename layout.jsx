import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'JudiTech Insight',
  description: 'AI-Powered Judicial Delay Predictor & Case Management Platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-inter bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="w-full bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
            {/* Brand */}
            <Link href="/" className="text-2xl font-bold text-blue-700">
              JudiTech Insight
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex space-x-6 text-sm font-medium">
              <Link href="/" className="hover:text-blue-700">Home</Link>
              <Link href="/about" className="hover:text-blue-700">About</Link>
              <Link href="/features" className="hover:text-blue-700">Features</Link>
              <Link href="/contact" className="hover:text-blue-700">Contact</Link>
            </div>

            {/* Login Button */}
            <div>
              <Link
                href="/auth"
                className="px-5 py-2 bg-blue-700 text-white rounded-lg shadow hover:bg-blue-800 transition"
              >
                Register
              </Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  )
}
