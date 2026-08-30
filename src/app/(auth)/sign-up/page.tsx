"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { signUp, type SignUp } from '../../../../auth'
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
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
const page = () => {
    const router = useRouter()
    const form = useForm<SignUp>({
        resolver: zodResolver(signUp),
        defaultValues: {
            name: '',
            email: '',
            password: ''
        }
    })
    async function onSubmit(data: SignUp) {
        const res = await authClient.signUp.email(data)
        if (res.error) {
            toast.add({
                type: "error",
                description: res.error.message
            })
            return
        }
        toast.add({
            type: 'success',
            description: "Sign up success plz login to continue"
        })
        router.push("/sign-in")
    }

    return (

        <Card className="w-full sm:max-w-md">
            <CardHeader>
                <CardTitle>Sign up</CardTitle>
                <CardDescription>
                    Start you jorney by signing up
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form id="sign-up" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="name">
                                        Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="name"
                                        aria-invalid={fieldState.invalid}
                                        autoComplete="off"
                                        type="text"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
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


            <CardFooter >
                <Field orientation="horizontal">
                    <Button type="button" variant="outline" onClick={() => form.reset()}>
                        Reset
                    </Button>
                    <Button type="submit" form="sign-up">
                        Submit
                    </Button>
                </Field>
                <Button variant={'link'}>
                    <Link href='/sign-in'>Sign in</Link>
                </Button>
            </CardFooter>
        </Card>

    )
}

export default page