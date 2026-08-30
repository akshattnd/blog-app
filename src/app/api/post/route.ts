import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeAction } from "@/lib/safeAction";
import { createPostSchema } from "@/schema/post";
import { ChartNoAxesColumnDecreasing } from "lucide-react";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
// create post
export const POST = safeAction(async (req: Request) => {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session) {
        return NextResponse.json({
            success: false, message: 'Unauthorized'
        }, { status: 401 })
    }
    const { data, success, error } = createPostSchema.safeParse(await req.json());
    if (!success) {
        return NextResponse.json({ success: false, message: "Validation Error", errors: error.flatten().fieldErrors })
    }
    const userId = session.user.id;
    const newPost = await prisma.post.create({ data: { ...data, authorId: userId } })
    return NextResponse.json({ success: true, message: 'Post created', data: newPost }, { status: 201 })
})
// get posts
export const GET = safeAction(async (req: Request) => {
    const { searchParams } = new URL(req.url)
    const limitParam = searchParams.get("limit");
    const skipParam = searchParams.get("skip");
    const category = searchParams.get("category");

    const limit = limitParam ? Number(limitParam) : 10;
    const skip = skipParam ? Number(skipParam) : 0;
    // Validate pagination params
    if (
        !Number.isInteger(limit) ||
        !Number.isInteger(skip) ||
        limit <= 0 ||
        skip < 0
    ) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid pagination parameters",
            },
            { status: 400 }
        );
    }
    // Prevent unnecessarily large queries
    if (limit > 50) {
        return NextResponse.json(
            {
                success: false,
                message: "Limit cannot be greater than 50",
            },
            { status: 400 }
        );
    }

    const where = {
        published: true,
        ...(category ? { category } : {}),
    };
    const [posts, total] = await Promise.all([
        prisma.post.findMany({
            where, skip, take: limit,
            orderBy: {
                createdAt: "desc"
            },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email:true,
                        image: true
                    }
                }
            }
        }),
        prisma.post.count({
            where,
        })
    ])
    return NextResponse.json({
        success: true,
        message: "Success",
        data: posts,
        pagination: {
            total, limit, skip, hasMore: skip + posts.length < total
        }
    })

})