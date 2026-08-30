import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { safeAction } from "@/lib/safeAction"
import { createPostSchema } from "@/schema/post"
import { headers } from "next/headers"
import { NextResponse } from "next/server"
type Params = { params: Promise<{ postId: string }> }
// update post

export const GET = safeAction(async (req: Request, { params }: Params) => {
    const { postId } = await params;
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session) return NextResponse.json({ success: false, message: "Unauthorized" })
    console.log('reached before prisma query')
    const post = await prisma.post.findFirst({
        where: {
            id: postId
        },
        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    image: true,
                }
            }
        }

    })
    if (!post) {
        return NextResponse.json({ success: false, message: 'Not found' }, { status: 404 })
    }
    return NextResponse.json({ success: true, message: 'post found', data: post })

})

export const PUT = safeAction(async (req: Request, { params }: Params) => {
    const { postId } = await params;
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session) return NextResponse.json({ success: false, message: "Unauthorized" })
    const { data, success, error } = createPostSchema.safeParse(await req.json())
    if (!success) {
        return Response.json({ success: false, message: "Validation error", errors: error.flatten().fieldErrors }, { status: 400 })
    }
    const updatedPost = await prisma.post.update({
        where: {
            id: postId
        },
        data: { ...data }
    })
    return Response.json({
        success: true, message: 'Post updated', data: updatedPost
    })
})
// delete post
export const DELETE = safeAction(async (req: Request, { params }: Params) => {
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (!session) return NextResponse.json({ success: false, message: "Unauthorized" })
    const { postId } = await params;
    const deletedPost = await prisma.post.delete({
        where: {
            id: postId,
            authorId: session.user.id
        }
    })
    if (!deletedPost) {
        return NextResponse.json({ success: false, message: "Not found" }, { status: 404 })
    }
    return NextResponse.json({ success: true, message: "Post deleted successfully!" })

})