import axios from "axios"

const BASE_URL = import.meta.env.VITE_BASE_URL

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }
})

api.interceptors.response.use(
    (res)=>res.data,
    (err) => {
        throw new Error({
            status: err.status,
            message: err.message
        })
    }
)

export default api