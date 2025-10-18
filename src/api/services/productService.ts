import { Product } from "@/types/product.type"
import { apiClient } from "../client"
import { endpoints } from "../endpoints"

export const productService = {
    getProducts: async ({limit = 0, offset = 0} = {}) => {
        const {data} = await apiClient.get(endpoints.products,{params: {limit, offset}})
        return data
    },
    getProductBySlug: async (slug: string) => {
        const {data} = await apiClient.get(endpoints.productBySlug(slug))
        return data
    },
    getProductsCount: async () => {
        const {data} = await apiClient.get(endpoints.products)
        const count = data.length
        return count
    },
    getSearchedProducts: async (searchedText: string) => {
        const {data} = await apiClient.get(endpoints.productSearch(searchedText),{params: {limit: 10, offset: 5}})
        return data
    },
    createProduct: async (data : any) => {
        const {data: res} = await apiClient.post(endpoints.products, data)
        return res
    },
    updateProduct: async () => {},
    deleteProduct: async () => {}
}