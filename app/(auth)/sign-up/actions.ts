"use server"

import { z } from "zod"
import { redirect } from "next/navigation"
import { PrismaClient } from "@/lib/generated/prisma/client"
import argon2 from "argon2"

const prisma = new PrismaClient()


const schema = z.object({
  name: z.string().min(1).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(100),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})


export async function registerAction(_prev: unknown, formData: FormData) {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" }
  }

  const { name, email, password } = parsed.data
  const exists = await prisma.user.findUnique({ where: { email } })
  if (exists) return { error: "Email already registered" }

  const hashedPassword = await argon2.hash(password)
  await prisma.user.create({ data: { name, email, hashedPassword } })

  redirect("/sign-in?registered=1")
}