import { useQuery } from "@tanstack/react-query"
import api from "../configs/api"

export default function useGetProductsByCategory(category) {
    const queryFn = async () => {
        if (!category) return []
        return await api.get(`products/category/${category}`)
    }

    return useQuery({
        queryFn,
        queryKey: [`PRODUCTS_BY_CATEGORY_${category}`],
    })
}
