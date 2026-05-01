"use server"

import { z } from "zod"

import { signIn } from "@/app/auth"
import { AuthError } from "next-auth"

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(8).max(100),
})

export const LoginAction = async (_prev: unknown, formData: FormData) => {
    const parsed = schema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" }
    
    const { email , password } = parsed.data

    try {
        await signIn("credentials", {
            email,
            password,
            redirectTo: "/"
        })        
    } catch (error){
        if (error instanceof AuthError )
        {
            switch (error.type) {
                case "CredentialsSignin":
                    return { error: "Email or Password Invalid" }
                default:
                    return { error: "Something went wrong" }
            }
            
        }
        throw error
    }

    
}

export const LoginWithGoogle = async () => {
    await signIn("google", { redirectTo: "/" })
}

