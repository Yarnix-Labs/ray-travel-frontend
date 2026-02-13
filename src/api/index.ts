import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from "axios";
import { toast } from "sonner";
import { ENDPOINTS } from "@/api/endpoints";

/** Base URL for the API (no trailing slash). */
export const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

const refreshClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

const refreshAccessToken = async (): Promise<{ accessToken: string; refreshToken: string } | null> => {
    const refreshToken = localStorage.getItem("ray_refresh_token");
    if (!refreshToken) {
        return null;
    }

    try {
        const { data } = await refreshClient.post<{
            success: boolean;
            data: { accessToken: string; refreshToken: string };
        }>(ENDPOINTS.authRefresh, { refreshToken });

        return data.data;
    } catch {
        return null;
    }
};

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
    async (error: AxiosError) => {
        const status = error.response?.status;
        const originalRequest = error.config as (AxiosRequestConfig & { _retry?: boolean }) | undefined;
        const message =
            (error.response?.data as { message?: string })?.message ||
            error.message ||
            "An unexpected error occurred";

        if (status === 401 && originalRequest && !originalRequest._retry) {
            originalRequest._retry = true;
            const tokens = await refreshAccessToken();
            if (tokens) {
                localStorage.setItem("ray_auth_token", tokens.accessToken);
                localStorage.setItem("ray_refresh_token", tokens.refreshToken);
                originalRequest.headers = originalRequest.headers || {};
                originalRequest.headers.Authorization = `Bearer ${tokens.accessToken}`;
                return axiosInstance(originalRequest);
            }
        }

        if (status === 401) {
            const hadToken = !!localStorage.getItem("ray_auth_token");
            localStorage.removeItem("ray_auth_token");
            localStorage.removeItem("ray_refresh_token");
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
