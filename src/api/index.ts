import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from "axios";
import { toast } from "sonner";
import { ENDPOINTS } from "@/api/endpoints";

/** Base URL for the API (no trailing slash). Must be set in Vercel for admin (e.g. https://api.ravlankatravels.com/api/v1). */
export const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
});

/** Admin subdomain: refresh token API is used when the app runs at https://admin.ravlankatravels.com */
const ADMIN_ORIGIN = "https://admin.ravlankatravels.com";

/** Dedicated client for refresh: no auth header, no cookies (cross-origin safe for admin.ravlankatravels.com). */
const refreshClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 15000,
    withCredentials: false,
});

// Ensure refresh requests use API_BASE_URL (VITE_API_URL) when on admin subdomain
refreshClient.interceptors.request.use((config) => {
    if (typeof window !== "undefined" && window.location.origin === ADMIN_ORIGIN && !import.meta.env.VITE_API_URL) {
        console.warn("[Auth] VITE_API_URL is not set; refresh may call wrong host. Set it in Vercel for", ADMIN_ORIGIN);
    }
    return config;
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
            const ax = err as { response?: { status?: number; data?: unknown }; message?: string; code?: string };
            const status = ax.response?.status;
            const isCorsOrNetwork = !ax.response && (ax.code === "ERR_NETWORK" || ax.message?.toLowerCase().includes("network"));
            if (import.meta.env.DEV) {
                console.warn("[Auth] Refresh failed", { status, code: ax.code, message: ax.message, data: ax.response?.data });
            } else {
                console.warn(
                    "[Auth] Refresh failed on hosted admin.",
                    isCorsOrNetwork
                        ? "Check: 1) VITE_API_URL in Vercel env points to your API (e.g. https://api.ravlankatravels.com/api/v1), 2) API CORS allows Origin: https://admin.ravlankatravels.com"
                        : status === 401
                            ? "Refresh token invalid or expired."
                            : `Status: ${status ?? ax.message}.`
                );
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
            // Redirect to admin login when session expired (admin subdomain uses /login, main site uses /admin/login)
            if (hadToken && typeof window !== "undefined") {
                const isAdminSubdomain = window.location.hostname.startsWith("admin.");
                const isAdminPath = window.location.pathname.startsWith("/admin") || isAdminSubdomain;
                if (isAdminPath) {
                    window.location.href = isAdminSubdomain ? "/login" : "/admin/login";
                    return Promise.reject(error);
                }
            }
        }

        // Skip global toast for requests flagged as silent (e.g. background notification polling)
        const isSilent = !!(originalRequest as any)?._silent;
        if (!isSilent) {
            toast.error(message);
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
