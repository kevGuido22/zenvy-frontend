import { axiosInstance } from "../utils/api";
import { useAuthStore } from "../store/useAuhtStore";


export const login = async (data) => {
    const response = await axiosInstance.post("/auth/login", data);

    const { token, user } = response.data

    localStorage.setItem("token", token);
    useAuthStore.getState().setUser(user);
    return response;
}

export const signUp = async (data) => {
    const response = await axiosInstance.post("/auth/register", data)

    return response;
}

export const logout = async () => {
    const response = await axiosInstance.post("/auth/logout")
    localStorage.removeItem('token')

    return response;
}