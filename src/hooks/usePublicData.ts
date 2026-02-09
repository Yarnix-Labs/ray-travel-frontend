/**
 * Public (marketing site) data hooks.
 * Use these in public pages/sections instead of importing from lib/data directly.
 * All hooks call the real API endpoints.
 */
import {
    useQuery,
    UseQueryResult,
} from "@tanstack/react-query";
import {
    getPublicTours,
    getPublicTourBySlug,
    getPublicDestinations,
    getPublicDestinationBySlug,
    getPublicBlogs,
    getPublicBlogBySlug,
    getPublicThingsToDo,
    getPublicDestinationsList,
    getPublicDestinationById,
    getPublicThingToDoBySlug,
} from "@/api/services/public";


// --- Tours ---
export function usePublicTours(): UseQueryResult<Awaited<ReturnType<typeof getPublicTours>>> {
    return useQuery({
        queryKey: ["public", "tours"],
        queryFn: getPublicTours,
    });
}

export function usePublicTourBySlug(slug: string | undefined) {
    return useQuery({
        queryKey: ["public", "tours", slug],
        queryFn: () => (slug ? getPublicTourBySlug(slug) : Promise.resolve(undefined)),
        enabled: !!slug,
    });
}

// --- Destinations ---

// ✅ By ID (published endpoint)
export function usePublicDestinationById(
    id: number | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicDestinationById>>> {
    return useQuery({
        queryKey: ["public", "destinations", "detail", id],
        queryFn: () => {
            if (!id) {
                return Promise.resolve(null);
            }
            return getPublicDestinationById(id);
        },
        enabled: !!id,  // Only run when ID exists
        staleTime: 5 * 60 * 1000,  // Cache for 5 minutes
        retry: 2,  // Retry failed requests twice
    });
}


export function usePublicDestinationsList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicDestinationsList>>> {
    return useQuery({
        queryKey: ["public", "destinations", "list", page],
        queryFn: () => getPublicDestinationsList(page),
    });
}

export function usePublicDestinations(): UseQueryResult<Awaited<ReturnType<typeof getPublicDestinations>>> {
    return useQuery({
        queryKey: ["public", "destinations"],
        queryFn: getPublicDestinations,
    });
}

export function usePublicDestinationBySlug(slug: string | undefined) {
    return useQuery({
        queryKey: ["public", "destinations", slug],
        queryFn: () => (slug ? getPublicDestinationBySlug(slug) : Promise.resolve(undefined)),
        enabled: !!slug,
    });
}

// --- Blogs ---
export function usePublicBlogs(): UseQueryResult<Awaited<ReturnType<typeof getPublicBlogs>>> {
    return useQuery({
        queryKey: ["public", "blogs"],
        queryFn: getPublicBlogs,
    });
}

export function usePublicBlogBySlug(slug: string | undefined) {
    return useQuery({
        queryKey: ["public", "blogs", slug],
        queryFn: () => (slug ? getPublicBlogBySlug(slug) : Promise.resolve(undefined)),
        enabled: !!slug,
    });
}

// --- Things to do ---
export function usePublicThingsToDo(): UseQueryResult<Awaited<ReturnType<typeof getPublicThingsToDo>>> {
    return useQuery({
        queryKey: ["public", "thingsToDo"],
        queryFn: getPublicThingsToDo,
    });
}

export function usePublicThingToDoBySlug(slug: string | undefined) {
    return useQuery({
        queryKey: ["public", "thingsToDo", slug],
        queryFn: () => (slug ? getPublicThingToDoBySlug(slug) : Promise.resolve(undefined)),
        enabled: !!slug,
    });
}
