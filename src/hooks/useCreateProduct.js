import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../configs/api";

export default function useCreateProduct() {
  const client = useQueryClient();

  const mutationFn = async (data) => {
    const res = await api.post("products", data);
    return res;
  };

  return useMutation({
    mutationFn,
    onSuccess: () => {
      client.invalidateQueries(["ALL_PRODUCTS"]);
    }
  });
}
