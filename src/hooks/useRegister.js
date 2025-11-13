import { useMutation } from "@tanstack/react-query";
import api from "../configs/api";

export default function useRegister() {
  const mutationFn = async (data) => {
    const res = await api.post("users", data);
    return res;
  };

  return useMutation({
    mutationFn,
    mutationKey: ["REGISTER"],
  });
}
