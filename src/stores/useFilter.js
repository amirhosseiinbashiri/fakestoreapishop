import { create } from "zustand"

const useFilter = create((set)=>{
    return {
        search: "",
        setSearch: (target) => {
            set(()=>{
                return {search: target}
            })
        }
    }
})

export default useFilter