"use client"

import Link from "next/link"
import { useActionState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogIn } from "lucide-react"
import { LoginAction, LoginWithGoogle } from "@/app/(auth)/sign-in/action"


export function LoginCard() {
  const [state, formAction] = useActionState(LoginAction, undefined)
  const [isPending, startTransition] = useTransition()

  const handleGoogleSignIn = () => {
    startTransition(async () => {
      await LoginWithGoogle()
    })
  }
  
  return (
    <div className="w-full max-w-md">
      <Card className="w-full">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>Sign in to continue reading and writing.</CardDescription>
        </CardHeader>

        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </div>

            {state?.error && (
              <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {state.error}
              </div>
            )}

            <div className="flex flex-col gap-2 border-t pt-4">
              <Button type="submit" className="w-full">
                <LogIn className="size-4" />
                Sign in
              </Button>

              <Button 
                type="button" 
                variant="outline" 
                className="w-full"
                onClick={handleGoogleSignIn}
                disabled={isPending}
              >
                Continue with Google
              </Button>

              <p className="pt-1 text-center text-sm text-muted-foreground">
                New here?{" "}
                <Link href="/sign-up" className="font-medium text-foreground hover:underline">
                  Create an account
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
