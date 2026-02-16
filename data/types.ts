export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

export interface Restaurant {
  id: string
  name: string
  description: string
  category: string
  whatsapp: string
  currency: string
  products: Product[]
}

export interface CartItem extends Product {
  quantity: number
}
