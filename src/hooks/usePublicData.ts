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
    getPublicDestinationBySlug,
    getPublicReviewsList,
    getPublicThingsToDoList,
    getPublicThingToDoBySlug,
    getPublicBlogsList,
    getPublicBlogPostBySlug,
    sendContactMessage,
    subscribeNewsletter,
    createBooking,
    getPublicTourPacakgesList,
    getPublicTourPackageBySlug,
    getPublicGalleryList 
} from "@/api/services/public";

import type { ContactMessage ,ContactMessageResponse, SubscribePayload, SubscribeResponse } from "@/lib/data/contactus";
import type { CreateBooking ,CreateBookingResponse } from "@/lib/data/booking";






// TourPackage

export function usePublicTourPackagesList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicTourPacakgesList>>> {
    return useQuery({
        queryKey: ["public", "tourpackages", "list", page],
        queryFn: () => getPublicTourPacakgesList(page),
    });
}


export function usePublicTourPackageBySlug(
    slug: string | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicTourPackageBySlug>>> {
    return useQuery({
        queryKey: ["public", "tourpackages", "detail", slug],
        queryFn: () => {
            if (!slug) {
                return Promise.resolve(null);
            }
            return getPublicTourPackageBySlug(slug);
        },
        enabled: !!slug,  // Only run when ID exists
        staleTime: 5 * 60 * 1000,  // Cache for 5 minutes
        retry: 2,  // Retry failed requests twice
    });
}




// --- Destinations ---

// ✅ By ID (published endpoint)
export function usePublicDestinationBySlug(
    slug: string | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicDestinationBySlug>>> {
    return useQuery({
        queryKey: ["public", "destinations", "detail", slug],
        queryFn: () => {
            if (!slug) {
                return Promise.resolve(null);
            }
            return getPublicDestinationBySlug(slug);
        },
        enabled: !!slug,  // Only run when ID exists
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

export function usePublicReviewsList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicReviewsList>>> {
    return useQuery({
        queryKey: ["public", "reviews", "list", page],
        queryFn: () => getPublicReviewsList(page),
    });
}

// --- Gallery ---

export function usePublicGalleryList(page: number = 1): UseQueryResult<Awaited<ReturnType<typeof getPublicGalleryList>>> {
    return useQuery({
        queryKey: ["public", "gallery", "list", page],
        queryFn: () => getPublicGalleryList(page),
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
export function usePublicThingToDoBySlug(
    slug: string | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicThingToDoBySlug>>> {
    return useQuery({
        queryKey: ["public", "thingsToDo", "detail", slug],
        queryFn: () => {
            if (!slug) {
                return Promise.resolve(null);
            }
            return getPublicThingToDoBySlug(slug);
        },
        enabled: !!slug,  // Only run when ID exists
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


export function usePublicBlogPostBySlug(
    slug: string | undefined
): UseQueryResult<Awaited<ReturnType<typeof getPublicBlogPostBySlug>>> {
    return useQuery({
        queryKey: ["public", "blogs", "detail", slug],
        queryFn: () => {
            if (!slug) {
                return Promise.resolve(null);
            }
            return getPublicBlogPostBySlug(slug);
        },
        enabled: !!slug,  // Only run when ID exists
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

export function useSubscribeNewsletter(): UseMutationResult<
  SubscribeResponse,
  Error,
  SubscribePayload
> {
  return useMutation({
    mutationFn: subscribeNewsletter,
    onSuccess: (data) => {
      console.log("✅ Newsletter subscription successful:", data);
    },
    onError: (error) => {
      console.error("❌ Failed to subscribe to newsletter:", error);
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



