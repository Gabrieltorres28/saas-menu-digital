import Link from 'next/link'
import { restaurants } from '@/data/restaurants'
import { Store } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Menú Digital
          </h1>
          <p className="text-xl text-gray-600">
            Selecciona un restaurante para ver su menú
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {restaurants.map((restaurant) => (
            <Link
              key={restaurant.id}
              href={`/${restaurant.id}`}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-primary-400 to-primary-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Store className="w-20 h-20 text-white opacity-50" />
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {restaurant.name}
                </h2>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <span>{restaurant.category}</span>
                  <span className="mx-2">•</span>
                  <span>{restaurant.products.length} productos</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
