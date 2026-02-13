/**
 * Public (marketing site) data hooks.
 * Use these in public pages/sections instead of importing from lib/data directly.
 * All hooks call the real API endpoints.
 */
import {
    useQuery,
    UseQueryResult,
    UseMutationResult,
    useMutation
} from "@tanstack/react-query";
import {
    getPublicDestinationsList,
    getPublicDestinationById,
    getPublicThingsToDoList,
    getPublicThingToDoById,
    getPublicBlogsList,
    getPublicBlogsById,
    sendContactMessage,
    createBooking,
    getPublicTourPacakgesList,
    getPublicTourPackageById 
} from "@/api/services/public";

import type { ContactMessage ,ContactMessageResponse } from "@/lib/data/contactus";
import type { CreateBooking ,CreateBookingResponse } from "@/lib/data/booking";






// TourPackage

export function usePublicTourPackagesList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicTourPacakgesList>>> {
    return useQuery({
        queryKey: ["public", "tourpackages", "list", page],
        queryFn: () => getPublicTourPacakgesList(page),
    });
}


export function usePublicTourPackageById(
    id: number | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicTourPackageById>>> {
    return useQuery({
        queryKey: ["public", "tourpackages", "detail", id],
        queryFn: () => {
            if (!id) {
                return Promise.resolve(null);
            }
            return getPublicTourPackageById(id);
        },
        enabled: !!id,  // Only run when ID exists
        staleTime: 5 * 60 * 1000,  // Cache for 5 minutes
        retry: 2,  // Retry failed requests twice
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





// --- Things to do ---


export function usePublicThingsToDoList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicThingsToDoList>>> {
    return useQuery({
        queryKey: ["public", "thingsToDo", "list", page],
        queryFn: () => getPublicThingsToDoList(page),
    });
}

// ✅ By ID (published endpoint)
export function usePublicThingToDoById(
    id: number | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicThingToDoById>>> {
    return useQuery({
        queryKey: ["public", "thingsToDo", "detail", id],
        queryFn: () => {
            if (!id) {
                return Promise.resolve(null);
            }
            return getPublicThingToDoById(id);
        },
        enabled: !!id,  // Only run when ID exists
        staleTime: 5 * 60 * 1000,  // Cache for 5 minutes
        retry: 2,  // Retry failed requests twice
    });
}





// --- Blogs ---


export function usePublicBlogsList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicBlogsList>>> {
    return useQuery({
        queryKey: ["public", "blogs", "list", page],
        queryFn: () => getPublicBlogsList(page),
    });
}


export function usePublicBlogPostById(
    id: number | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicBlogsById>>> {
    return useQuery({
        queryKey: ["public", "blogs", "detail", id],
        queryFn: () => {
            if (!id) {
                return Promise.resolve(null);
            }
            return getPublicBlogsById(id);
        },
        enabled: !!id,  // Only run when ID exists
        staleTime: 5 * 60 * 1000,  // Cache for 5 minutes
        retry: 2,  // Retry failed requests twice
    });
}





export function useSendContactMessage(): UseMutationResult<
  ContactMessageResponse,
  Error,
  Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
> {
  return useMutation({
    mutationFn: sendContactMessage,
    onSuccess: (data) => {
      console.log("✅ Contact message sent successfully:", data);
    },
    onError: (error) => {
      console.error("❌ Failed to send contact message:", error);
    },
  });
}


export function useSendCreateBooking(): UseMutationResult<
  CreateBookingResponse,
  Error,
  Omit<CreateBooking, 'id' | 'createdAt'>
> {
  return useMutation({
    mutationFn: createBooking,
    onSuccess: (data) => {
      console.log("✅ Booking created successfully:", data);
    },
    onError: (error) => {
      console.error("❌ Failed to create booking:", error);
    },
  });
}



