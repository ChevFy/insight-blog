"use client"

import { useState } from "react"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Link from "next/link"
import { ChevronDown, LogIn, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [categoryOpen, setCategoryOpen] = useState(false)

    return (
        <nav className="navbar fixed top-0 left-0 z-50 w-full h-15 border-b">
            <div className="flex justify-between items-center w-full h-full px-4 sm:px-6 md:px-10 gap-4">
                <div className="flex items-center gap-3 lg:gap-5 font-bold">
                    <Link className="navbar-home text-nowrap" href="/">
                        Insight Blog
                    </Link>

                    <div className="hidden lg:flex items-center gap-3">
                        <Link href="/">Blog</Link>
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="font-bold">
                                        Category
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <NavigationMenuLink>Category 1</NavigationMenuLink>
                                        <NavigationMenuLink>Category 2</NavigationMenuLink>
                                        <NavigationMenuLink>Category 3</NavigationMenuLink>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                        <Link href="/">About</Link>
                    </div>
                </div>

                <div className="hidden md:block flex-1 max-w-sm">
                    <Field orientation="horizontal">
                        <Input type="search" placeholder="Search..." />
                        <Button>Search</Button>
                    </Field>
                </div>

                <div className="hidden lg:flex gap-3 items-center">
                    <ThemeToggle />
                    <Button asChild>
                        <Link href="/sign-in">
                            <LogIn />
                            <span className="text-l font-bold">Sign-In</span>
                        </Link>
                    </Button>
                </div>

                <div className="flex lg:hidden items-center gap-2">
                    <ThemeToggle />
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Toggle menu"
                        aria-expanded={open}
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? <X /> : <Menu />}
                    </Button>
                </div>
            </div>

            {open && (
                <div className="lg:hidden bg-background border-b shadow-sm">
                    <div className="flex flex-col px-4 py-4 gap-3 font-bold">
                        <div className="md:hidden">
                            <Field orientation="horizontal">
                                <Input type="search" placeholder="Search..." />
                                <Button>Search</Button>
                            </Field>
                        </div>
                        <Link href="/" onClick={() => setOpen(false)}>
                            Blog
                        </Link>
                        <div className="flex flex-col">
                            <button
                                type="button"
                                aria-expanded={categoryOpen}
                                onClick={() => setCategoryOpen((v) => !v)}
                                className="flex items-center justify-between font-bold py-1"
                            >
                                Category
                                <ChevronDown
                                    className={`h-4 w-4 transition-transform ${
                                        categoryOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                            {categoryOpen && (
                                <div className="flex flex-col gap-2 pl-4 pt-2 text-sm font-normal">
                                    <Link href="/" onClick={() => setOpen(false)}>
                                        Category 1
                                    </Link>
                                    <Link href="/" onClick={() => setOpen(false)}>
                                        Category 2
                                    </Link>
                                    <Link href="/" onClick={() => setOpen(false)}>
                                        Category 3
                                    </Link>
                                </div>
                            )}
                        </div>
                        <Link href="/" onClick={() => setOpen(false)}>
                            About 
                        </Link>
                        <Button asChild className="w-full mt-2">
                            <Link href="/sign-in" onClick={() => setOpen(false)}>
                                <LogIn />
                                <span className="font-bold">Sign-In</span>
                            </Link>
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    )
}
