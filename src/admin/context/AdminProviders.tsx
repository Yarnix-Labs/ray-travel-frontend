import { ReactNode } from "react";
import { AdminAuthProvider } from "./AdminAuth";
import { TourProvider } from "./TourContext";
import { GalleryProvider } from "./GalleryContext";

export const AdminProviders = ({ children }: { children: ReactNode }) => {
    return (
        <AdminAuthProvider>
            <TourProvider>
                <GalleryProvider>{children}</GalleryProvider>
            </TourProvider>
        </AdminAuthProvider>
    );
};
