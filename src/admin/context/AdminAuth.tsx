import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

interface AdminAuthContextType {
    isAuthenticated: boolean;
    login: (password: string) => boolean;
    logout: () => void;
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
        if (storedAuth === "true") {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const login = (password: string) => {
        // Simple hardcoded password for demo
        if (password === "admin123") {
            localStorage.setItem("ray_admin_auth", "true");
            setIsAuthenticated(true);
            toast.success("Welcome back, Admin!");

            // Redirect to dashboard if on login page
            const from = location.state?.from?.pathname || "/admin";
            navigate(from, { replace: true });
            return true;
        } else {
            toast.error("Invalid password");
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem("ray_admin_auth");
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
