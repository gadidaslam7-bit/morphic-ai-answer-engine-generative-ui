'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function ModelsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Models' },
    { id: 'compact', name: 'Compact' },
    { id: 'sedan', name: 'Sedan' },
    { id: 'suv', name: 'SUV' },
  ]

  const models = [
    {
      id: 1,
      name: 'Seat Ibiza',
      category: 'compact',
      price: 'From 180,000 MAD',
      description: 'The perfect city car with sporty design and efficient performance',
      specs: {
        engine: '1.0 TSI',
        power: '95 HP',
        transmission: 'Manual/Automatic',
        fuel: 'Petrol',
      },
    },
    {
      id: 2,
      name: 'Seat Leon',
      category: 'sedan',
      price: 'From 250,000 MAD',
      description: 'Dynamic design meets cutting-edge technology',
      specs: {
        engine: '1.5 TSI',
        power: '130 HP',
        transmission: 'Manual/DSG',
        fuel: 'Petrol',
      },
    },
    {
      id: 3,
      name: 'Seat Ateca',
      category: 'suv',
      price: 'From 320,000 MAD',
      description: 'The SUV that combines versatility with style',
      specs: {
        engine: '1.5 TSI',
        power: '150 HP',
        transmission: 'DSG',
        fuel: 'Petrol',
      },
    },
    {
      id: 4,
      name: 'Seat Arona',
      category: 'suv',
      price: 'From 220,000 MAD',
      description: 'Compact SUV with big personality',
      specs: {
        engine: '1.0 TSI',
        power: '110 HP',
        transmission: 'Manual/DSG',
        fuel: 'Petrol',
      },
    },
    {
      id: 5,
      name: 'Seat Tarraco',
      category: 'suv',
      price: 'From 420,000 MAD',
      description: 'The largest SUV in the Seat family',
      specs: {
        engine: '2.0 TSI',
        power: '190 HP',
        transmission: 'DSG 4Drive',
        fuel: 'Petrol',
      },
    },
    {
      id: 6,
      name: 'Seat Leon Sportstourer',
      category: 'sedan',
      price: 'From 280,000 MAD',
      description: 'Estate versatility with sporty character',
      specs: {
        engine: '1.5 TSI',
        power: '130 HP',
        transmission: 'Manual/DSG',
        fuel: 'Petrol',
      },
    },
  ]

  const filteredModels =
    selectedCategory === 'all'
      ? models
      : models.filter((model) => model.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-red-600">Models</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our complete range of vehicles designed for every lifestyle
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Models Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredModels.map((model) => (
              <div
                key={model.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden border border-red-600/20 hover:border-red-600/50 transition-all duration-300 transform hover:scale-105"
              >
                {/* Model Image Placeholder */}
                <div className="h-56 bg-gradient-to-br from-red-900/30 to-gray-800 flex items-center justify-center">
                  <div className="text-7xl">🚗</div>
                </div>

                {/* Model Info */}
                <div className="p-6">
                  <div className="text-sm text-red-600 font-semibold mb-2 uppercase">
                    {categories.find((c) => c.id === model.category)?.name}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{model.name}</h3>
                  <p className="text-gray-400 mb-4">{model.description}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="bg-black/30 p-2 rounded">
                      <div className="text-gray-500">Engine</div>
                      <div className="font-semibold">{model.specs.engine}</div>
                    </div>
                    <div className="bg-black/30 p-2 rounded">
                      <div className="text-gray-500">Power</div>
                      <div className="font-semibold">{model.specs.power}</div>
                    </div>
                    <div className="bg-black/30 p-2 rounded">
                      <div className="text-gray-500">Transmission</div>
                      <div className="font-semibold text-xs">
                        {model.specs.transmission}
                      </div>
                    </div>
                    <div className="bg-black/30 p-2 rounded">
                      <div className="text-gray-500">Fuel</div>
                      <div className="font-semibold">{model.specs.fuel}</div>
                    </div>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                    <span className="text-xl font-bold text-red-600">
                      {model.price}
                    </span>
                    <Link
                      href="/seat-morocco/contact"
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold"
                    >
                      Inquire Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Find Your Perfect Match
          </h2>
          <p className="text-xl mb-8 text-red-50">
            Schedule a test drive and experience the Seat difference
          </p>
          <Link
            href="/seat-morocco/contact"
            className="inline-block bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors duration-300"
          >
            Book Test Drive
          </Link>
        </div>
      </section>
    </div>
  )
}
