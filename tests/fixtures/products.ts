// Shared domain fixtures for the food e-commerce scenarios S1–S3 (test plan, Section 3.1).

export interface Product {
  name: string
  category: string | null | undefined
  price: number
  producer: string
  contents?: string | null
}

export interface CartItem {
  product: Product
  quantity: number
}

/** Shared fixture from test plan Section 6.2 (used by TC-FILT-*). */
export const products: Product[] = [
  { name: 'Oat Milk', category: 'Dairy-Free', price: 2.49, producer: 'Kaslink' },
  { name: 'Rye Bread', category: 'Bakery', price: 3.2, producer: 'Fazer' },
  { name: 'Berry Jam', category: '', price: 4.5, producer: 'Kaslink' },
]

/** Larger catalogue used for pagination (S1/S3). Returns a fresh copy on every call. */
export function makeCatalogue(count: number): Product[] {
  return Array.from({ length: count }, (_, i) => ({
    name: `Product ${i + 1}`,
    category: i % 2 === 0 ? 'Bakery' : 'Dairy',
    price: Math.round((1 + i * 0.35) * 100) / 100,
    producer: i % 3 === 0 ? 'Fazer' : 'Valio',
  }))
}

export const cart: CartItem[] = [
  { product: products[0], quantity: 2 }, // 4.98
  { product: products[1], quantity: 1 }, // 3.20
  { product: products[2], quantity: 3 }, // 13.50
]
