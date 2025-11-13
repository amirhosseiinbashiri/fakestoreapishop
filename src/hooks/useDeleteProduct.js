import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../configs/api";

export default function useDeleteProduct() {
  const client = useQueryClient();

  const mutationFn = async (id) => {
    const res = await api.delete(`products/${id}`);
    return res;
  };

  return useMutation({
    mutationFn,
    onSuccess: () => {
      client.invalidateQueries(["ALL_PRODUCTS"]);
    },
  });
}
