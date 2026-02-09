import { MockService } from "./api";
import { blogPosts, BlogPost } from "@/lib/data/blogPosts";

export interface AdminBlogPost extends BlogPost {
    published?: boolean;
    publishedAt?: string;
    headerTitle?: string;
    headerImage?: string;
    contentBlocks?: { type?: string; content?: string; title?: string; image?: string; description?: string }[];
}

class BlogService extends MockService<AdminBlogPost> {
    constructor() {
        super("ray_admin_blogs", blogPosts as AdminBlogPost[]);
    }
}

export const blogService = new BlogService();
