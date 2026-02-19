import axiosInstance from "@/api";
import { ApiService } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import { handleApiResponse, handleAxiosError, type ApiResponse } from "./errorHandler";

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

export interface BlogStats {
    total: number;
    published: number;
    drafts: number;
}

export type BlogApiResponse = ApiResponse<AdminBlogPost>;

class BlogService extends ApiService<AdminBlogPost> {
    constructor() {
        super(ENDPOINTS.blogs);
    }

    async createBlog(payload: CreateBlogPayload): Promise<AdminBlogPost> {
        try {
            const { data } = await axiosInstance.post<BlogApiResponse>(ENDPOINTS.blogsCreate, payload);
            return handleApiResponse(data, "Failed to create blog post");
        } catch (error) {
            handleAxiosError(error, "Failed to create blog post");
            throw error; // This will never execute, but TypeScript needs it
        }
    }

    async updateBlog(id: string | number, payload: CreateBlogPayload): Promise<AdminBlogPost> {
        try {
            const { data } = await axiosInstance.put<BlogApiResponse>(ENDPOINTS.blogsUpdate(id), payload);
            return handleApiResponse(data, "Failed to update blog post");
        } catch (error) {
            handleAxiosError(error, "Failed to update blog post");
            throw error; // This will never execute, but TypeScript needs it
        }
    }

    async updateStatus(id: string | number, status: "PUBLISHED" | "DRAFT"): Promise<AdminBlogPost> {
        try {
            const { data } = await axiosInstance.put<BlogApiResponse>(
                ENDPOINTS.blogsStatus(id),
                { status } satisfies BlogStatusPayload
            );
            return handleApiResponse(data, "Failed to update blog post status");
        } catch (error) {
            handleAxiosError(error, "Failed to update blog post status");
            throw error; // This will never execute, but TypeScript needs it
        }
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

    async getStats(): Promise<BlogStats> {
        try {
            const { data } = await axiosInstance.get<ApiResponse<BlogStats>>(ENDPOINTS.blogsStats);
            return handleApiResponse(data, "Failed to fetch blog stats");
        } catch (error) {
            handleAxiosError(error, "Failed to fetch blog stats");
            throw error; // This will never execute, but TypeScript needs it
        }
    }
}

export const blogService = new BlogService();
