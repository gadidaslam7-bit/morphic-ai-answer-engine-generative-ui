'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
    {
      title: 'Welcome to Seat Morocco',
      subtitle: 'Experience the Future of Driving',
      cta: 'Explore Models',
    },
    {
      title: 'Innovation Meets Design',
      subtitle: 'Discover Our Latest Collection',
      cta: 'View Collection',
    },
    {
      title: 'Drive Your Passion',
      subtitle: 'Book Your Test Drive Today',
      cta: 'Book Now',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const featuredModels = [
    {
      id: 1,
      name: 'Seat Ibiza',
      category: 'Compact',
      price: 'From 180,000 MAD',
      description: 'Urban style meets dynamic performance',
    },
    {
      id: 2,
      name: 'Seat Leon',
      category: 'Sedan',
      price: 'From 250,000 MAD',
      description: 'The perfect blend of elegance and power',
    },
    {
      id: 3,
      name: 'Seat Ateca',
      category: 'SUV',
      price: 'From 320,000 MAD',
      description: 'Adventure awaits in every journey',
    },
  ]

  const features = [
    {
      icon: '🚗',
      title: 'Latest Models',
      description: 'Explore our newest vehicle lineup',
    },
    {
      icon: '🔧',
      title: 'Expert Service',
      description: 'Professional maintenance and care',
    },
    {
      icon: '💳',
      title: 'Flexible Financing',
      description: 'Tailored payment solutions',
    },
    {
      icon: '🛡️',
      title: 'Warranty Coverage',
      description: 'Comprehensive protection plans',
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Slider */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-black z-0" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="transition-all duration-1000 ease-in-out">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-8">
              {heroSlides[currentSlide].subtitle}
            </p>
            <Link
              href="/seat-morocco/models"
              className="inline-block bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
            >
              {heroSlides[currentSlide].cta}
            </Link>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-2 mt-12">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-red-600 w-8' : 'bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-red-600"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose <span className="text-red-600">Seat Morocco</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-red-600/20 hover:border-red-600/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Models Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="text-red-600">Models</span>
          </h2>
          <p className="text-center text-gray-400 mb-16 text-lg">
            Discover our most popular vehicles
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredModels.map((model) => (
              <div
                key={model.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-red-600/20 hover:border-red-600/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className="h-48 bg-gradient-to-br from-red-900/30 to-gray-800 flex items-center justify-center">
                  <div className="text-6xl">🚗</div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-red-600 font-semibold mb-2">
                    {model.category}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
                  <p className="text-gray-400 mb-4">{model.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-red-600">
                      {model.price}
                    </span>
                    <Link
                      href="/seat-morocco/models"
                      className="text-white hover:text-red-600 transition-colors"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/seat-morocco/models"
              className="inline-block bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-colors duration-300"
            >
              View All Models
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Experience Seat?
          </h2>
          <p className="text-xl mb-8 text-red-50">
            Book your test drive today and feel the difference
          </p>
          <Link
            href="/seat-morocco/contact"
            className="inline-block bg-black text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-900 transition-colors duration-300"
          >
            Book Test Drive
          </Link>
        </div>
      </section>
    </div>
  )
}
