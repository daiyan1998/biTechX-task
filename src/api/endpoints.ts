

export const endpoints = {
    // Product
    products:  `/products`,
    productsByCategoryId: (category: string) => `/products?category=${category}`,
    productBySlug: (slug: string) => `/products/${slug}`,
    productSearch: (searchQuery: string) => `/products?search?searchedText=${searchQuery}`,

    // Category
    categories: () => `/categories`,

    // auth
    login: `/auth`,
    register: `/auth/register`
}