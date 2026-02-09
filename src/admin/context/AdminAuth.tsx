import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { adminAuthService } from "@/admin/services/authService";

interface AdminAuthContextType {
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => Promise<void>;
    isLoading: boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Check if user is logged in
        const storedAuth = localStorage.getItem("ray_admin_auth");
        const storedToken = localStorage.getItem("ray_auth_token");
        if (storedAuth === "true" || !!storedToken) {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        try {
            const data = await adminAuthService.login({ email, password });
            const accessToken = data.data.tokens.accessToken;
            const refreshToken = data.data.tokens.refreshToken;
            localStorage.setItem("ray_auth_token", accessToken);
            localStorage.setItem("ray_refresh_token", refreshToken);
            localStorage.setItem("ray_admin_auth", "true");
            setIsAuthenticated(true);
            toast.success("Welcome back, Admin!");

            // Redirect to dashboard if on login page
            const from = location.state?.from?.pathname || "/admin";
            navigate(from, { replace: true });
            return true;
        } catch {
            return false;
        }
    };

    const logout = async () => {
        try {
            await adminAuthService.logout();
        } catch {
            // Ignore logout API failures and still clear client state
        }
        localStorage.removeItem("ray_admin_auth");
        localStorage.removeItem("ray_auth_token");
        localStorage.removeItem("ray_refresh_token");
        setIsAuthenticated(false);
        toast.info("Logged out successfully");
        navigate("/admin/login");
    };

    return (
        <AdminAuthContext.Provider value={{ isAuthenticated, login, logout, isLoading }}>
            {children}
        </AdminAuthContext.Provider>
    );
};

export const useAdminAuth = () => {
    const context = useContext(AdminAuthContext);
    if (context === undefined) {
        throw new Error("useAdminAuth must be used within an AdminAuthProvider");
    }
    return context;
};
