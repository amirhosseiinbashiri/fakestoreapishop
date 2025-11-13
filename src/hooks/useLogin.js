import { useMutation } from "@tanstack/react-query";
import api from "../configs/api";

export default function useLogin() {
  const mutationFn = async (data) => {
    const res = await api.post("auth/login", data);
    return res;
  };

  return useMutation({
    mutationFn,
    mutationKey: ["LOGIN"],
  });
}
