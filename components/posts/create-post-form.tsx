"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ImagePlus, Trash2, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ImageCropper } from "@/components/posts/image-cropper"
import { createPostAction } from "@/app/(posts)/createpost/createpostAction"
import { useRouter } from "next/navigation"

const DRAFT_KEY = "insight-blog:create-post:draft"
const MAX_IMAGE_BYTES = 5 * 1024 * 1024

const CATEGORIES = [
    { value: "technology", label: "Technology" },
    { value: "design", label: "Design" },
    { value: "writing", label: "Writing" },
    { value: "lifestyle", label: "Lifestyle" },
    { value: "business", label: "Business" },
]

type DraftShape = {
    title: string
    category: string
    excerpt: string
    content: string
    coverImage: string | null
}

const EMPTY_DRAFT: DraftShape = {
    title: "",
    category: "",
    excerpt: "",
    content: "",
    coverImage: null,
}

function dataUrlToBlob(dataUrl: string): Blob {
    const [header, base64] = dataUrl.split(",")
    const mime = /data:([^;]+)/.exec(header)?.[1] ?? "image/jpeg"
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    return new Blob([bytes], { type: mime })
}

export function CreatePostForm() {
    const router = useRouter()
    const fileInputRef = useRef<HTMLInputElement | null>(null)
    const [form, setForm] = useState<DraftShape>(() => {
        try {
            const raw = localStorage.getItem(DRAFT_KEY)
            if (!raw) return EMPTY_DRAFT
            const parsed = JSON.parse(raw) as { data: DraftShape }
            return parsed.data
        } catch {
            return EMPTY_DRAFT
        }
    })
    const [rawImage, setRawImage] = useState<string | null>(null)
    const [cropOpen, setCropOpen] = useState(false)
    const [savedAt, setSavedAt] = useState<string | null>(() => {
        try {
            const raw = localStorage.getItem(DRAFT_KEY)
            if (!raw) return null
            const parsed = JSON.parse(raw) as { savedAt: string }
            return parsed.savedAt
        } catch {
            return null
        }
    })
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState<"draft" | "publish" | null>(null)

    function update<K extends keyof DraftShape>(key: K, value: DraftShape[K]) {
        setForm((prev) => ({ ...prev, [key]: value }))
    }

    function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        e.target.value = ""
        if (!file) return
        if (!file.type.startsWith("image/")) {
            setError("File must be an image")
            return
        }
        if (file.size > MAX_IMAGE_BYTES) {
            setError("File is too large, max 5MB")
            return
        }
        setError(null)
        const reader = new FileReader()
        reader.onload = () => {
            setRawImage(typeof reader.result === "string" ? reader.result : null)
            setCropOpen(true)
        }
        reader.readAsDataURL(file)
    }

    function handleCropConfirm(dataUrl: string) {
        update("coverImage", dataUrl)
        setRawImage(null)
        setCropOpen(false)
    }

    function handleCropCancel() {
        setRawImage(null)
        setCropOpen(false)
    }

    function validate(): string | null {
        if (!form.title.trim()) return "Please enter a title"
        if (!form.category) return "Please select a category"
        if (!form.content.trim()) return "Please enter content"
        return null
    }

    function handleSaveDraft() {
        void submit("draft")
    }

    async function submit(mode: "draft" | "publish") {
        if (mode === "publish") {
            const v = validate()
            if (v) {
                setError(v)
                return
            }
        }
        if (mode === "draft" && !form.title.trim()) {
            setError("Draft must have a title")
            return
        }
        setError(null)
        setSubmitting(mode)
        try {
            const fd = new FormData()
            fd.set("title", form.title)
            fd.set("excerpt", form.excerpt)
            fd.set("content", form.content)
            fd.set("category", form.category)
            fd.set("mode", mode)
            if (form.coverImage) {
                const blob = dataUrlToBlob(form.coverImage)
                fd.set("cover", new File([blob], "cover.jpg", { type: blob.type }))
            }
            const result = await createPostAction(fd)
            if (!result.ok) {
                setError(result.error)
                return
            }
            localStorage.removeItem(DRAFT_KEY)
            if (result.published) {
                router.push(`/post/${result.slug}`)
            } else {
                router.refresh()
                alert("Draft saved to database")
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Save failed")
        } finally {
            setSubmitting(null)
        }
    }

    function handlePublish() {
        void submit("publish")
    }

    function clearDraft() {
        localStorage.removeItem(DRAFT_KEY)
        setForm(EMPTY_DRAFT)
        setSavedAt(null)
        setError(null)
    }

    return (
        <form
            className="rounded-3xl border bg-card p-6 shadow-sm md:p-8"
            onSubmit={(e) => {
                e.preventDefault()
                handlePublish()
            }}
        >
            <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                        Post details
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-card-foreground">
                        Post details
                    </h2>
                </div>
                <div className="hidden rounded-full border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground sm:block">
                    {savedAt ? `Draft saved ${new Date(savedAt).toLocaleTimeString()}` : "Draft"}
                </div>
            </div>

            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        id="title"
                        type="text"
                        placeholder="Enter your article title"
                        value={form.title}
                        onChange={(e) => update("title", e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                        value={form.category}
                        onValueChange={(v) => update("category", v)}
                    >
                        <SelectTrigger id="category" className="w-full">
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                            {CATEGORIES.map((c) => (
                                <SelectItem key={c.value} value={c.value}>
                                    {c.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label>Cover image</Label>
                    <div className="rounded-2xl border border-dashed bg-background p-4">
                        {form.coverImage ? (
                            <div className="space-y-3">
                                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
                                    <Image
                                        src={form.coverImage}
                                        alt="Cover preview"
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        <RefreshCw className="mr-2 h-4 w-4" />
                                        Change image
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => update("coverImage", null)}
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Remove image
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/30 px-4 py-10 text-sm text-muted-foreground transition-colors hover:bg-muted/60"
                            >
                                <ImagePlus className="h-6 w-6" />
                                <span>Choose an image (≤ 5MB) and crop before use</span>
                            </button>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={onPickFile}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea
                        id="excerpt"
                        rows={4}
                        placeholder="Brief summary of what this article is about"
                        value={form.excerpt}
                        onChange={(e) => update("excerpt", e.target.value)}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="content">Content</Label>
                    <Textarea
                        id="content"
                        rows={12}
                        placeholder="Enter the main content of your article here"
                        value={form.content}
                        onChange={(e) => update("content", e.target.value)}
                    />
                </div>
            </div>

            {error && (
                <p className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                </p>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {savedAt ? (
                    <button
                        type="button"
                        onClick={clearDraft}
                        className="text-xs text-muted-foreground underline-offset-4 hover:underline"
                    >
                        Clear draft
                    </button>
                ) : (
                    <span />
                )}
                <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleSaveDraft}
                        disabled={submitting !== null}
                    >
                        {submitting === "draft" ? "Saving..." : "Save draft"}
                    </Button>
                    <Button type="submit" disabled={submitting !== null}>
                        {submitting === "publish" ? "Publishing..." : "Publish post"}
                    </Button>
                </div>
            </div>

            <ImageCropper
                open={cropOpen}
                src={rawImage}
                onCancel={handleCropCancel}
                onConfirm={handleCropConfirm}
            />
        </form>
    )
}
