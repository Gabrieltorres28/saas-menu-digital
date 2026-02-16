'use client'

import { useState, useMemo } from 'react'
import { restaurants } from '@/data/restaurants'
import { CartItem, Product } from '@/data/types'
import { ShoppingCart, Plus, Minus, Trash2, Send, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function RestaurantPage({ params }: { params: { restaurant: string } }) {
  const restaurant = restaurants.find((r) => r.id === params.restaurant)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Restaurante no encontrado
          </h1>
          <Link href="/" className="text-primary-600 hover:text-primary-700">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true)
  }

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = item.quantity + delta
            return { ...item, quantity: newQuantity }
          }
          return item
        })
        .filter((item) => item.quantity > 0)
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const clearCart = () => {
    setCart([])
  }

  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }, [cart])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: restaurant.currency,
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const generateWhatsAppLink = () => {
    const orderText = cart
      .map((item) => `• ${item.name} x${item.quantity} - ${formatCurrency(item.price * item.quantity)}`)
      .join('\n')

    const message = `🛒 *Nuevo Pedido - ${restaurant.name}*\n\n${orderText}\n\n*Total: ${formatCurrency(total)}*\n\n¡Gracias!`
    
    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${restaurant.whatsapp}?text=${encodedMessage}`
  }

  const categories = useMemo(() => {
    const cats = Array.from(new Set(restaurant.products.map((p) => p.category)))
    return cats
  }, [restaurant])

  return (
    <div className="min-h-screen bg-gray-50 pb-24 md:pb-8">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {restaurant.name}
                </h1>
                <p className="text-sm text-gray-600">{restaurant.description}</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="md:hidden relative p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Products Grid */}
          <div className="flex-1">
            {categories.map((category) => (
              <div key={category} className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-primary-500 pb-2">
                  {category}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {restaurant.products
                    .filter((p) => p.category === category)
                    .map((product) => (
                      <div
                        key={product.id}
                        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                      >
                        <div className="relative h-48 bg-gray-200">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xl font-bold text-primary-600">
                              {formatCurrency(product.price)}
                            </span>
                            <button
                              onClick={() => addToCart(product)}
                              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
                            >
                              <Plus className="w-4 h-4" />
                              Agregar
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Cart Sidebar */}
          <div className="hidden md:block w-96 sticky top-24 h-fit">
            <Cart
              cart={cart}
              total={total}
              formatCurrency={formatCurrency}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              generateWhatsAppLink={generateWhatsAppLink}
            />
          </div>
        </div>
      </div>

      {/* Mobile Cart Modal */}
      {isCartOpen && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[85vh] flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold">Mi Pedido</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <Cart
                cart={cart}
                total={total}
                formatCurrency={formatCurrency}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
                clearCart={clearCart}
                generateWhatsAppLink={generateWhatsAppLink}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

interface CartProps {
  cart: CartItem[]
  total: number
  formatCurrency: (amount: number) => string
  updateQuantity: (productId: string, delta: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
  generateWhatsAppLink: () => string
}

function Cart({
  cart,
  total,
  formatCurrency,
  updateQuantity,
  removeFromCart,
  clearCart,
  generateWhatsAppLink,
}: CartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <ShoppingCart className="w-6 h-6" />
          Mi Pedido
        </h2>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Vaciar
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Tu carrito está vacío</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-sm truncate">
                    {item.name}
                  </h3>
                  <p className="text-primary-600 font-bold text-sm">
                    {formatCurrency(item.price)}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 bg-white rounded hover:bg-gray-100 border"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-semibold w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 bg-white rounded hover:bg-gray-100 border"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 space-y-3">
            <div className="flex justify-between items-center text-lg">
              <span className="font-semibold">Subtotal:</span>
              <span className="font-bold">{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between items-center text-2xl">
              <span className="font-bold">Total:</span>
              <span className="font-bold text-primary-600">
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
          >
            <Send className="w-5 h-5" />
            Enviar por WhatsApp
          </a>
        </>
      )}
    </div>
  )
}
