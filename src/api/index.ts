import axios, { AxiosInstance, AxiosError } from "axios";
import { toast } from "sonner";

/** Base URL for the API (no trailing slash). */
export const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

// Request interceptor: attach auth token when present (admin)
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("ray_auth_token");
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor: 401 handling + global error toast
axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        const status = error.response?.status;
        const message =
            (error.response?.data as { message?: string })?.message ||
            error.message ||
            "An unexpected error occurred";

        if (status === 401) {
            const hadToken = !!localStorage.getItem("ray_auth_token");
            localStorage.removeItem("ray_auth_token");
            // Redirect to admin login only when we had a token (admin session expired)
            if (hadToken && typeof window !== "undefined") {
                const isAdminPath = window.location.pathname.startsWith("/admin");
                if (isAdminPath) {
                    window.location.href = "/admin/login";
                    return Promise.reject(error);
                }
            }
        }

        toast.error(message);
        return Promise.reject(error);
    }
);

export default axiosInstance;
