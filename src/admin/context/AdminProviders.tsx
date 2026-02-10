import { ReactNode } from "react";
import { AdminAuthProvider } from "./AdminAuth";

export const AdminProviders = ({ children }: { children: ReactNode }) => {
    return (
        <AdminAuthProvider>
            {children}
        </AdminAuthProvider>
    );
};
