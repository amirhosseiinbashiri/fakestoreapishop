import { useQuery } from "@tanstack/react-query"
import api from "../configs/api"

export default function useGetSingleProduct(id) {
    const queryFn = async() => {
        return await api.get(`products/${id}`)
    }

    return useQuery({
        queryFn,
        queryKey: [`GET_PRODUCT_${id}`]
    })
}