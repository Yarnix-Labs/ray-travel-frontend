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

// Only one refresh in flight; others wait and reuse the result
let refreshPromise: Promise<{ accessToken: string; refreshToken: string } | null> | null = null;

const refreshAccessToken = async (): Promise<{ accessToken: string; refreshToken: string } | null> => {
    const refreshToken = localStorage.getItem("ray_refresh_token");
    if (!refreshToken) {
        if (import.meta.env.DEV) console.warn("[Auth] No refresh token in storage");
        return null;
    }

    if (refreshPromise) {
        return refreshPromise;
    }

    refreshPromise = (async () => {
        try {
            // Backend: POST /auth/refresh with body { "refreshToken": "..." }
            const { data } = await refreshClient.post(ENDPOINTS.authRefresh, { refreshToken });
            // Support common response shapes: data.data, data.tokens, or data itself
            const raw = data as Record<string, unknown>;
            const tokens =
                (raw?.data as { accessToken?: string; refreshToken?: string } | undefined) ||
                (raw?.tokens as { accessToken?: string; refreshToken?: string } | undefined) ||
                (raw as { accessToken?: string; refreshToken?: string });
            const access = tokens?.accessToken ?? (tokens as { access_token?: string })?.access_token;
            const refresh = tokens?.refreshToken ?? (tokens as { refresh_token?: string })?.refresh_token;
            if (access && refresh) {
                return { accessToken: access, refreshToken: refresh };
            }
            if (import.meta.env.DEV) console.warn("[Auth] Refresh response missing accessToken/refreshToken", data);
            return null;
        } catch (err: unknown) {
            const ax = err as { response?: { status?: number; data?: unknown } };
            if (import.meta.env.DEV) {
                console.warn("[Auth] Refresh failed", ax.response?.status, ax.response?.data ?? (err as Error).message);
            }
            return null;
        } finally {
            refreshPromise = null;
        }
    })();

    return refreshPromise;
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
