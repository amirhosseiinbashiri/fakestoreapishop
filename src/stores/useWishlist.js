import { create } from "zustand"

const prevWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const useWishlist = create((set)=>{
    return {
        wishlist: prevWishlist,
        add: (id) => {
            set((state) => {
                return { wishlist: [...state.wishlist, id]};
            })
        },
        remove: (id) => {
            set((state) => {
                const newWishlist = state.wishlist.filter(itemId => itemId !== id);
                return { wishlist: newWishlist };
            })
        },
        clear: (id) => {
            set(() => {
                return { wishlist: []};
            })
        }
    }
})

export default useWishlist