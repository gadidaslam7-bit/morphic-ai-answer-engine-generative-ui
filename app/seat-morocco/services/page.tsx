'use client'

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: 'Maintenance & Repair',
      description: 'Expert maintenance and repair services to keep your Seat running smoothly.',
      features: [
        'Regular maintenance checks',
        'Engine diagnostics',
        'Brake system service',
        'Oil change & filters',
      ],
      icon: '🔧',
    },
    {
      id: 2,
      title: 'Genuine Parts',
      description: 'Original Seat parts and accessories for optimal performance.',
      features: [
        'OEM quality parts',
        'Warranty coverage',
        'Fast delivery',
        'Expert installation',
      ],
      icon: '⚙️',
    },
    {
      id: 3,
      title: 'Financing Options',
      description: 'Flexible financing solutions tailored to your needs.',
      features: [
        'Competitive rates',
        'Flexible terms',
        'Quick approval',
        'Trade-in options',
      ],
      icon: '💳',
    },
    {
      id: 4,
      title: 'Insurance Services',
      description: 'Comprehensive insurance packages for complete peace of mind.',
      features: [
        'Full coverage options',
        'Roadside assistance',
        'Accident support',
        'Competitive premiums',
      ],
      icon: '🛡️',
    },
    {
      id: 5,
      title: 'Test Drive',
      description: 'Experience the thrill of driving a Seat before you buy.',
      features: [
        'No obligation',
        'Expert guidance',
        'Multiple models',
        'Flexible scheduling',
      ],
      icon: '🚗',
    },
    {
      id: 6,
      title: 'After-Sales Support',
      description: '24/7 customer support for all your needs.',
      features: [
        'Dedicated support team',
        'Emergency assistance',
        'Online booking',
        'Customer portal',
      ],
      icon: '📞',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-red-600">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive services designed to enhance your Seat ownership experience
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-red-600/20 hover:border-red-600/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-400">
                      <span className="text-red-600 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-red-50">
            Contact us today to learn more about our services
          </p>
          <a
            href="/seat-morocco/contact"
            className="inline-block bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-900 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}
