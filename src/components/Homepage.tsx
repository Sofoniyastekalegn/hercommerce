import React from 'react'
import { Flower2, UtensilsCrossed, Palette, Sparkles, Scissors, ShoppingBag } from 'lucide-react'
import { DemoDataButton } from './DemoDataButton'

const categories = [
  { id: 'flowers', name: 'Flowers', icon: Flower2, color: 'from-pink-400 to-rose-500' },
  { id: 'food-catering', name: 'Food & Catering', icon: UtensilsCrossed, color: 'from-orange-400 to-red-500' },
  { id: 'handcrafts', name: 'Handcrafts', icon: Palette, color: 'from-purple-400 to-indigo-500' },
  { id: 'jewelry', name: 'Jewelry', icon: Sparkles, color: 'from-yellow-400 to-amber-500' },
  { id: 'beauty', name: 'Beauty & Cosmetics', icon: Scissors, color: 'from-teal-400 to-cyan-500' },
  { id: 'fashion', name: 'Fashion & Accessories', icon: ShoppingBag, color: 'from-fuchsia-400 to-pink-500' }
]

interface HomepageProps {
  onCategoryClick: (category: string) => void
}

export function Homepage({ onCategoryClick }: HomepageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Empower Her
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Discover amazing products from women entrepreneurs
          </p>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto mb-6">
            Browse by category to find local sellers, watch product videos, and support women-owned businesses in your area
          </p>
          <DemoDataButton />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.id)}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative z-10 flex flex-col items-center gap-4">
                  <div className={`p-6 rounded-full bg-gradient-to-br ${category.color} shadow-lg`}>
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-2xl text-gray-800 group-hover:text-gray-900">
                    {category.name}
                  </h2>
                  <p className="text-gray-500 text-center">
                    Explore unique products
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
