import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../configs/api";

export default function useUpdateProduct() {
  const client = useQueryClient();

  const mutationFn = async ({ id, data }) => {
    return await api.put(`products/${id}`, data);
  };

  return useMutation({
    mutationFn,
    onSuccess: () => {
      client.invalidateQueries(["ALL_PRODUCTS"]);
    },
  });
}
