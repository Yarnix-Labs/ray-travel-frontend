import { ApiService } from "./api";
import { ENDPOINTS } from "@/api/endpoints";
import type { BlogPost } from "@/lib/data/blogPosts";

export interface AdminBlogPost extends BlogPost {
    published?: boolean;
    publishedAt?: string;
    headerTitle?: string;
    headerImage?: string;
    contentBlocks?: { type?: string; content?: string; title?: string; image?: string; description?: string }[];
}

class BlogService extends ApiService<AdminBlogPost> {
    constructor() {
        super(ENDPOINTS.blogs);
    }
}

export const blogService = new BlogService();
