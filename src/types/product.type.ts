import { Category } from "./category.type"

export interface Product {
  id: string
  name: string
  description: string
  images: string[]
  price: number
  slug: string
  createdAt?: string
  updatedAt?: string
  category: Category
}
