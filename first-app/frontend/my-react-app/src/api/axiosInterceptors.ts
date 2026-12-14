import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true
})

api.interceptors.response.use(
    (response) => {
        return response
    },
    (error)=> {
        if(error.response?.status === 401 && window.location.pathname !== "/login") {
            window.location.href = "/login"
        }

        return Promise.reject(error)
    })

export default api