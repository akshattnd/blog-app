"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { signIn, type SignIn } from '../../../../auth'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import Link from "next/link";

const page = () => {
    const router = useRouter()
    const form = useForm<SignIn>({
        resolver: zodResolver(signIn),
        defaultValues: {
            email: '',
            password: ''
        }
    })
    async function onSubmit(data: SignIn) {
        const res = await authClient.signIn.email(data)
        if (res.error) {
            toast.add({
                type: "error",
                description: res.error.message
            })

        } else {

            toast.add({
                type: 'success',
                description: "Login success"
            })

        }
        router.push("/")

    }

    return (

        <Card className="w-full sm:max-w-md">
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>

                </CardDescription>
            </CardHeader>
            <CardContent>
                <form id="sign-in" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="email"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Login button not working on mobile"
                                        autoComplete="off"
                                        type="email"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="password"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Login button not working on mobile"
                                        autoComplete="off"
                                        type="password"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                    </FieldGroup>

                </form>
            </CardContent>


            <CardFooter>
                <Field orientation="horizontal">
                    <Button type="button" variant="outline" onClick={() => form.reset()}>
                        Reset
                    </Button>
                    <Button type="submit" form="sign-in">
                        Submit
                    </Button>
                </Field>
                <Button variant={'link'}>
                    <Link href='/sign-up'>Sign up</Link>
                </Button>
            </CardFooter>
        </Card>

    )
}

export default page