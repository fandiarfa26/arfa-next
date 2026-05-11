import { Product } from '../types/product.type'

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Coffee Latte',
    description: 'Smooth espresso with creamy milk',
    price: 25000,
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Rich foam with strong espresso',
    price: 30000,
  },
  {
    id: '3',
    name: 'Americano',
    description: 'Espresso diluted with hot water',
    price: 22000,
  },
  {
    id: '4',
    name: 'Mocha',
    description: 'Chocolate flavored coffee drink',
    price: 32000,
  },
  {
    id: '5',
    name: 'Vanilla Latte',
    description: 'Latte with vanilla syrup',
    price: 33000,
  },
  {
    id: '6',
    name: 'Caramel Macchiato',
    description: 'Espresso with caramel sauce',
    price: 35000,
  },
  {
    id: '7',
    name: 'Flat White',
    description: 'Velvety steamed milk and espresso',
    price: 29000,
  },
  {
    id: '8',
    name: 'Cold Brew',
    description: 'Slow steeped cold coffee',
    price: 28000,
  },
  {
    id: '9',
    name: 'Matcha Latte',
    description: 'Japanese green tea with milk',
    price: 34000,
  },
  {
    id: '10',
    name: 'Espresso',
    description: 'Strong and bold coffee shot',
    price: 18000,
  },
  {
    id: '11',
    name: 'Hazelnut Latte',
    description: 'Latte infused with hazelnut syrup',
    price: 34000,
  },
  {
    id: '12',
    name: 'Affogato',
    description: 'Espresso poured over ice cream',
    price: 36000,
  },
]

export const productService = {
  async getAll(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return mockProducts
  },
}
