import { useQuery } from "@tanstack/react-query"
import api from "../configs/api"

export default function useGetAllCategories() {
    const queryFn = async() => {
        return await api.get("products/categories")
    }

    return useQuery({
        queryFn,
        queryKey: ["ALL_CATEGORIES"]
    })
}