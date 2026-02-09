import axiosInstance from "@/api";
import { ENDPOINTS } from "@/api/endpoints";

export interface AdminLoginRequest {
    email: string;
    password: string;
}

export interface AdminLoginResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        tokens: {
            accessToken: string;
            refreshToken: string;
        };
    };
    timestamp: string;
    path: string;
}

export const adminAuthService = {
    async login(payload: AdminLoginRequest): Promise<AdminLoginResponse> {
        const { data } = await axiosInstance.post<AdminLoginResponse>(ENDPOINTS.authLogin, payload);
        return data;
    },
    async logout(): Promise<AdminLogoutResponse> {
        const { data } = await axiosInstance.post<AdminLogoutResponse>(ENDPOINTS.authLogout);
        return data;
    },
};

export interface AdminRefreshResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: {
        accessToken: string;
        refreshToken: string;
    };
    timestamp: string;
    path: string;
}

export interface AdminLogoutResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: null;
    timestamp: string;
    path: string;
}
