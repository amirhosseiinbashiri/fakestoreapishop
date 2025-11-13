import { create } from "zustand";

import Cookies from "js-cookie";

const prevToken = Cookies.get("token") || null

const useAuth = create((set)=>({
    token: prevToken,
    setToken: (newToken) => {
        Cookies.set("token", newToken, {expires: 7})
        set({token: newToken})
    },
    clearToken: () => {
        Cookies.remove("token");
        set({ token: null });
  },
}))

export default useAuth;