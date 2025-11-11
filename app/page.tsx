'use client'

import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  const cakes = [
    {
      name: 'Classic Vanilla Dream',
      description: 'Layers of vanilla sponge with silky buttercream',
      price: '$45'
    },
    {
      name: 'Chocolate Decadence',
      description: 'Rich dark chocolate cake with ganache filling',
      price: '$50'
    },
    {
      name: 'Red Velvet Romance',
      description: 'Smooth red velvet with cream cheese frosting',
      price: '$48'
    },
    {
      name: 'Lemon Bliss',
      description: 'Zesty lemon cake with light buttercream',
      price: '$46'
    },
    {
      name: 'Strawberry Fields',
      description: 'Fresh strawberry cake with whipped cream',
      price: '$52'
    },
    {
      name: 'Caramel Heaven',
      description: 'Butter cake with salted caramel drizzle',
      price: '$55'
    }
  ]

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-3xl font-serif text-amber-900">Nivora</div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
              <button onClick={() => scrollToSection('menu')} className="nav-link">Menu</button>
              <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
              <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 nav-link">Home</button>
              <button onClick={() => scrollToSection('menu')} className="block w-full text-left py-2 nav-link">Menu</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 nav-link">About</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 nav-link">Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-serif text-amber-900 mb-6">
                Handcrafted with Love
              </h1>
              <p className="text-xl text-neutral-700 mb-8 leading-relaxed">
                Welcome to Nivora, where two passionate bakers unite their craft to create extraordinary cakes and pastries. Every treat is a masterpiece made fresh in our home kitchen.
              </p>
              <button
                onClick={() => scrollToSection('menu')}
                className="bg-amber-900 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-amber-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Explore Our Cakes
              </button>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-200 to-rose-200 rounded-full opacity-20 absolute inset-0 blur-3xl"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">🎂</div>
                  <p className="text-2xl font-serif text-amber-900">Fresh Daily</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif text-amber-900 mb-4">Our Signature Cakes</h2>
            <p className="text-xl text-neutral-600">Made to order with the finest ingredients</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cakes.map((cake, index) => (
              <div key={index} className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
                <div className="text-5xl mb-4">🍰</div>
                <h3 className="text-2xl font-serif text-amber-900 mb-3">{cake.name}</h3>
                <p className="text-neutral-600 mb-4">{cake.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-900">{cake.price}</span>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="bg-amber-900 text-white px-6 py-2 rounded-full hover:bg-amber-800 transition-all"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-rose-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-5xl font-serif text-amber-900 mb-6">Our Story</h2>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                Nivora began as a shared dream between two passionate bakers who fell in love with both each other and the art of baking. Together, we combine our unique skills and decades of experience to create unforgettable treats.
              </p>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                One of us brings expertise in classic European techniques, while the other specializes in modern flavor combinations. This perfect blend of tradition and innovation is what makes Nivora special.
              </p>
              <p className="text-lg text-neutral-700 leading-relaxed">
                Every cake is baked fresh to order in our home kitchen, ensuring the highest quality and personal attention to detail. We believe that baking is not just a skill—it's an expression of love and care.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center transform rotate-2">
                  <div className="text-6xl mb-3">👨‍🍳</div>
                  <p className="font-serif text-xl text-amber-900">Master Baker</p>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center transform -rotate-2 mt-8">
                  <div className="text-6xl mb-3">👩‍🍳</div>
                  <p className="font-serif text-xl text-amber-900">Pastry Chef</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif text-amber-900 mb-4">Place Your Order</h2>
            <p className="text-xl text-neutral-600">We'd love to create something special for you</p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="space-y-6 mb-8">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">📞</div>
                <div>
                  <p className="font-semibold text-amber-900">Phone</p>
                  <p className="text-neutral-700">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-3xl">✉️</div>
                <div>
                  <p className="font-semibold text-amber-900">Email</p>
                  <p className="text-neutral-700">orders@nivora.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-3xl">📍</div>
                <div>
                  <p className="font-semibold text-amber-900">Location</p>
                  <p className="text-neutral-700">Home-based bakery, serving the local community</p>
                </div>
              </div>
            </div>

            <div className="border-t border-amber-200 pt-8">
              <h3 className="text-2xl font-serif text-amber-900 mb-4">Ordering Information</h3>
              <ul className="space-y-3 text-neutral-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Please order at least 48 hours in advance</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Custom designs and flavors available upon request</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Local pickup or delivery options available</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>We accommodate dietary restrictions—just ask!</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 text-center">
              <a
                href="tel:5551234567"
                className="inline-block bg-amber-900 text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-amber-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Call to Order Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-3xl font-serif mb-4">Nivora</h3>
              <p className="text-amber-100">Handcrafted cakes made with love</p>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('menu')} className="block text-amber-100 hover:text-white transition-colors">Menu</button>
                <button onClick={() => scrollToSection('about')} className="block text-amber-100 hover:text-white transition-colors">About Us</button>
                <button onClick={() => scrollToSection('contact')} className="block text-amber-100 hover:text-white transition-colors">Contact</button>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">Hours</h4>
              <p className="text-amber-100">Taking orders:</p>
              <p className="text-amber-100">Monday - Saturday</p>
              <p className="text-amber-100">9:00 AM - 6:00 PM</p>
            </div>
          </div>
          <div className="border-t border-amber-800 pt-8 text-center text-amber-100">
            <p>&copy; 2024 Nivora Home Bakery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
