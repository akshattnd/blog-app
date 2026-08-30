import { z } from "zod";

export const createPostSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(200, "Title cannot exceed 200 characters"),

    content: z
        .string()
        .trim()
        .min(10, "Content must be at least 10 characters"),

    excerpt: z
        .string()
        .trim()
        .max(500, "Excerpt cannot exceed 500 characters")
        .optional(),

    coverImage: z
        .url("Invalid cover image URL")
        .optional(),

    category: z
        .string()
        .trim()
        .min(1, "Category is required")
        .max(50, "Category cannot exceed 50 characters"),
    published: z.boolean().default(true).optional()
});
export type CreatePost = z.infer<typeof createPostSchema>