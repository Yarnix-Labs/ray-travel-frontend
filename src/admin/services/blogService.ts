import axiosInstance from "@/api";
import { ApiService } from "./api";
import { ENDPOINTS } from "@/api/endpoints";

// Standalone Admin Blog Post interface - separate from public BlogPost
export interface AdminBlogPost {
    // Core fields (same as BlogPost but independent)
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    readingTime: string;
    coverImage: string;
    tags: string[];
    views: number;
    content: string;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
    authorName: string;
    
    // Additional fields used in admin forms
    category?: string;
    
    // Admin-specific fields
    published?: boolean;
    headerTitle?: string;
    headerImage?: string;
    contentBlocks?: { type?: string; content?: string; title?: string; image?: string; description?: string }[];
    relatedBlogs?: number[];
    images?: string[];
    
    // Fallback fields for backward compatibility (API might return these)
    image?: string; // fallback for coverImage
    readTime?: string; // fallback for readingTime
    author?: string; // fallback for authorName
}

export interface CreateBlogPayload {
    title: string;
    content: string;
    excerpt?: string;
    coverImage?: string;
    readingTime?: string;
    category?: string;
    authorName?: string;
    relatedBlogs?: number[];
    images?: string[];
    tags?: string[];
}

export interface BlogStatusPayload {
    status: "PUBLISHED" | "DRAFT";
}

export interface BlogListResponse {
    items: AdminBlogPost[];
    meta: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}

export interface BlogApiResponse {
    success: boolean;
    statusCode: number;
    message: string;
    data: AdminBlogPost | null;
    error?: {
        code: string;
    };
    timestamp?: string;
    path?: string;
}

class BlogService extends ApiService<AdminBlogPost> {
    constructor() {
        super(ENDPOINTS.blogs);
    }

    async createBlog(payload: CreateBlogPayload): Promise<AdminBlogPost> {
        try {
            const { data } = await axiosInstance.post<BlogApiResponse>(ENDPOINTS.blogsCreate, payload);
            
            // Check if the API response indicates failure
            if (!data.success || !data.data) {
                const errorMessage = data.message || "Failed to create blog post";
                const error = new Error(errorMessage) as Error & { code?: string; statusCode?: number };
                error.code = data.error?.code;
                error.statusCode = data.statusCode;
                throw error;
            }
            
            return data.data;
        } catch (error: any) {
            // Re-throw if it's already our custom error
            if (error.message && (error.code || error.statusCode)) {
                throw error;
            }
            // Otherwise, wrap axios errors
            const errorMessage = error.response?.data?.message || error.message || "Failed to create blog post";
            const customError = new Error(errorMessage) as Error & { code?: string; statusCode?: number };
            customError.code = error.response?.data?.error?.code;
            customError.statusCode = error.response?.status || error.statusCode;
            throw customError;
        }
    }

    async updateBlog(id: string | number, payload: CreateBlogPayload): Promise<AdminBlogPost> {
        const { data } = await axiosInstance.put<{ data?: AdminBlogPost }>(ENDPOINTS.blogsUpdate(id), payload);
        return (data as { data?: AdminBlogPost })?.data ?? (data as AdminBlogPost);
    }

    async updateStatus(id: string | number, status: "PUBLISHED" | "DRAFT"): Promise<AdminBlogPost> {
        const { data } = await axiosInstance.put<{ data?: AdminBlogPost }>(
            ENDPOINTS.blogsStatus(id),
            { status } satisfies BlogStatusPayload
        );
        return (data as { data?: AdminBlogPost })?.data ?? (data as AdminBlogPost);
    }

    async deleteBlog(id: string | number): Promise<void> {
        await axiosInstance.delete(ENDPOINTS.blogsDelete(id));
    }

    async getPublishedList(page: number = 1): Promise<BlogListResponse> {
        const { data } = await axiosInstance.get<{ data?: BlogListResponse }>(
            `${ENDPOINTS.blogsPublishedList}?page=${page}`
        );
        return (data as { data?: BlogListResponse })?.data ?? (data as BlogListResponse);
    }

    async getDraftsList(page: number = 1): Promise<BlogListResponse> {
        const { data } = await axiosInstance.get<{ data?: BlogListResponse }>(
            `${ENDPOINTS.blogsDraftsList}?page=${page}`
        );
        return (data as { data?: BlogListResponse })?.data ?? (data as BlogListResponse);
    }

    async getPublishedById(id: string | number): Promise<AdminBlogPost> {
        const { data } = await axiosInstance.get<{ data?: AdminBlogPost }>(ENDPOINTS.blogsPublishedById(id));
        return (data as { data?: AdminBlogPost })?.data ?? (data as AdminBlogPost);
    }

    async getDraftById(id: string | number): Promise<AdminBlogPost> {
        const { data } = await axiosInstance.get<{ data?: AdminBlogPost }>(ENDPOINTS.blogsDraftById(id));
        return (data as { data?: AdminBlogPost })?.data ?? (data as AdminBlogPost);
    }
}

export const blogService = new BlogService();
