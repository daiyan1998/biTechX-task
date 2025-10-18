import { apiClient } from "../client"
import { endpoints } from "../endpoints"

export const categoryService = {
    getCategories: async () => {
        const {data} = await apiClient.get(endpoints.categories())
        return data
    }
}