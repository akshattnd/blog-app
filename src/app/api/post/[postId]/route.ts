import { safeAction } from "@/lib/safeAction"
type Params = { params: Promise<{ postId: string }> }
// update post
export const Put = safeAction(async (req: Request, { params }: Params) => {

})
// get single post
export const GET = safeAction(async (req: Request, { params }: Params) => {

})
// delete post
export const DELETE = safeAction(async (req: Request, { params }: Params) => {

})