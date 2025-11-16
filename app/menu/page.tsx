'use client'

import { useState } from 'react'
import Image from 'next/image'

type MenuItem = {
  id: string
  name: string
  nameAr: string
  description: string
  price: number
  category: string
  image?: string
  popular?: boolean
}

const menuData: MenuItem[] = [
  // Pizzas
  {
    id: '1',
    name: 'Margherita',
    nameAr: 'مارغريتا',
    description: 'Fresh mozzarella, tomato sauce, basil',
    price: 45,
    category: 'pizzas',
    popular: true
  },
  {
    id: '2',
    name: 'Vegetarian Supreme',
    nameAr: 'نباتية سوبريم',
    description: 'Bell peppers, mushrooms, olives, onions, fresh mozzarella',
    price: 55,
    category: 'pizzas',
    popular: true
  },
  {
    id: '3',
    name: 'Quattro Formaggi',
    nameAr: 'أربعة أجبان',
    description: 'Mozzarella, gorgonzola, parmesan, fontina',
    price: 60,
    category: 'pizzas'
  },
  {
    id: '4',
    name: 'Pepperoni',
    nameAr: 'بيبروني',
    description: 'Spicy pepperoni, mozzarella, tomato sauce',
    price: 50,
    category: 'pizzas'
  },
  {
    id: '5',
    name: 'BBQ Chicken',
    nameAr: 'دجاج باربيكيو',
    description: 'Grilled chicken, BBQ sauce, red onions, cilantro',
    price: 58,
    category: 'pizzas'
  },
  {
    id: '6',
    name: 'Mediterranean',
    nameAr: 'متوسطية',
    description: 'Feta cheese, olives, sun-dried tomatoes, arugula',
    price: 56,
    category: 'pizzas'
  },
  // Appetizers
  {
    id: '7',
    name: 'Bruschetta',
    nameAr: 'بروشيتا',
    description: 'Toasted bread with tomatoes, garlic, basil',
    price: 25,
    category: 'appetizers',
    popular: true
  },
  {
    id: '8',
    name: 'Mozzarella Sticks',
    nameAr: 'أصابع الموتزاريلا',
    description: 'Crispy fried mozzarella with marinara sauce',
    price: 28,
    category: 'appetizers'
  },
  {
    id: '9',
    name: 'Garlic Bread',
    nameAr: 'خبز بالثوم',
    description: 'Toasted bread with garlic butter and herbs',
    price: 18,
    category: 'appetizers'
  },
  {
    id: '10',
    name: 'Caprese Salad',
    nameAr: 'سلطة كابريزي',
    description: 'Fresh mozzarella, tomatoes, basil, balsamic glaze',
    price: 32,
    category: 'appetizers'
  },
  // Salads
  {
    id: '11',
    name: 'Caesar Salad',
    nameAr: 'سلطة سيزر',
    description: 'Romaine lettuce, parmesan, croutons, Caesar dressing',
    price: 35,
    category: 'salads'
  },
  {
    id: '12',
    name: 'Greek Salad',
    nameAr: 'سلطة يونانية',
    description: 'Cucumber, tomatoes, olives, feta cheese, olive oil',
    price: 38,
    category: 'salads'
  },
  {
    id: '13',
    name: 'Arugula Salad',
    nameAr: 'سلطة الجرجير',
    description: 'Fresh arugula, cherry tomatoes, parmesan shavings',
    price: 33,
    category: 'salads'
  },
  // Beverages
  {
    id: '14',
    name: 'Fresh Orange Juice',
    nameAr: 'عصير برتقال طازج',
    description: 'Freshly squeezed orange juice',
    price: 15,
    category: 'beverages'
  },
  {
    id: '15',
    name: 'Soft Drinks',
    nameAr: 'مشروبات غازية',
    description: 'Coca-Cola, Sprite, Fanta',
    price: 8,
    category: 'beverages'
  },
  {
    id: '16',
    name: 'Iced Tea',
    nameAr: 'شاي مثلج',
    description: 'Refreshing iced tea with lemon',
    price: 12,
    category: 'beverages'
  },
  {
    id: '17',
    name: 'Mineral Water',
    nameAr: 'مياه معدنية',
    description: 'Still or sparkling',
    price: 6,
    category: 'beverages'
  },
  // Desserts
  {
    id: '18',
    name: 'Tiramisu',
    nameAr: 'تيراميسو',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 30,
    category: 'desserts',
    popular: true
  },
  {
    id: '19',
    name: 'Panna Cotta',
    nameAr: 'باناكوتا',
    description: 'Creamy vanilla dessert with berry sauce',
    price: 28,
    category: 'desserts'
  },
  {
    id: '20',
    name: 'Chocolate Lava Cake',
    nameAr: 'كيك الشوكولاتة',
    description: 'Warm chocolate cake with molten center',
    price: 32,
    category: 'desserts'
  }
]

const categories = [
  { id: 'all', name: 'All Items', nameAr: 'جميع الأصناف' },
  { id: 'pizzas', name: 'Pizzas', nameAr: 'بيتزا' },
  { id: 'appetizers', name: 'Appetizers', nameAr: 'مقبلات' },
  { id: 'salads', name: 'Salads', nameAr: 'سلطات' },
  { id: 'beverages', name: 'Beverages', nameAr: 'مشروبات' },
  { id: 'desserts', name: 'Desserts', nameAr: 'حلويات' }
]

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredMenu =
    selectedCategory === 'all'
      ? menuData
      : menuData.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-12 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
              <span className="text-3xl">🍕</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight">Cappero Presto</h1>
          </div>
          <p className="text-xl text-emerald-100 mb-2">Taste Without Limits</p>
          <p className="text-lg text-emerald-200 font-arabic">مذاق بلا حدود والتجربة بلا قيود</p>
        </div>
      </header>

      {/* Category Filter */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm shadow-md border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                <span className="block">{category.name}</span>
                <span className="block text-sm opacity-90">{category.nameAr}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-emerald-100"
            >
              {/* Item Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center relative">
                <span className="text-7xl">
                  {item.category === 'pizzas' && '🍕'}
                  {item.category === 'appetizers' && '🥗'}
                  {item.category === 'salads' && '🥬'}
                  {item.category === 'beverages' && '🥤'}
                  {item.category === 'desserts' && '🍰'}
                </span>
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    ⭐ Popular
                  </div>
                )}
              </div>

              {/* Item Details */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-lg text-emerald-600 font-arabic">{item.nameAr}</p>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-emerald-600">{item.price} SAR</span>
                  <button className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 py-2 rounded-full font-semibold hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMenu.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">No items found in this category</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-700 to-emerald-800 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Cappero Presto</h3>
            <p className="text-emerald-200">Authentic Italian Cuisine</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-2 text-lg">📍 Location</h4>
              <p className="text-emerald-200">Visit us for the best Italian experience</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-lg">⏰ Hours</h4>
              <p className="text-emerald-200">Daily: 11:00 AM - 11:00 PM</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-lg">📞 Contact</h4>
              <p className="text-emerald-200">Call us for reservations</p>
            </div>
          </div>
          <div className="border-t border-emerald-600 pt-6">
            <p className="text-emerald-200">© 2024 Cappero Presto. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
