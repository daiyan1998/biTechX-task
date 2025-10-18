import { Product } from "@/types/product.type"
import { ProductCard } from "./ProductCard"

const Products = ({products}:{products: Product[]}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
  )
}

export default Products