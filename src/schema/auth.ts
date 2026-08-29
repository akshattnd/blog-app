import z from "zod"
export const signUp = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(8, 'password must contain at least 8 characters')
})
export const signIn = signUp.omit({
    name: true
})
export type SignUp = z.infer<typeof signUp>
export type SignIn = z.infer<typeof signIn>