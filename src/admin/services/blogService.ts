import axiosInstance from "@/api";
import { ApiService } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { BlogPost } from "@/lib/data/blogPosts";

export interface AdminBlogPost extends BlogPost {
    published?: boolean;
    publishedAt?: string;
    headerTitle?: string;
    headerImage?: string;
    contentBlocks?: { type?: string; content?: string; title?: string; image?: string; description?: string }[];
    /** API create/update shape */
    coverImage?: string;
    readingTime?: string;
    authorName?: string;
    relatedBlogs?: number[];
    images?: string[];
    tags?: string[];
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

class BlogService extends ApiService<AdminBlogPost> {
    constructor() {
        super(ENDPOINTS.blogs);
    }

    async createBlog(payload: CreateBlogPayload): Promise<AdminBlogPost> {
        const { data } = await axiosInstance.post<{ data?: AdminBlogPost }>(ENDPOINTS.blogsCreate, payload);
        return (data as { data?: AdminBlogPost })?.data ?? (data as AdminBlogPost);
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
