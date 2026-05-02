import "server-only"

import { createClient, type SupabaseClient } from "@supabase/supabase-js"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const BUCKET = process.env.SUPABASE_BUCKET ?? "post-covers"
const MAX_BYTES = 5 * 1024 * 1024

let cached: SupabaseClient | null = null

function getClient(): SupabaseClient {
    if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
        throw new Error(
            "Supabase Storage env missing. ต้องตั้ง NEXT_PUBLIC_SUPABASE_URL และ SUPABASE_SERVICE_ROLE_KEY",
        )
    }
    if (!cached) {
        cached = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
            auth: { persistSession: false, autoRefreshToken: false },
        })
    }
    return cached
}

function pickExtension(file: File): string {
    const fromName = file.name.split(".").pop()?.toLowerCase()
    if (fromName && /^[a-z0-9]{1,5}$/.test(fromName)) return fromName
    const fromType = file.type.split("/")[1]
    return fromType && /^[a-z0-9]{1,5}$/.test(fromType) ? fromType : "jpg"
}

export async function uploadCoverImage(file: File, userId: string): Promise<string> {
    if (file.size === 0) throw new Error("ไฟล์ว่าง")
    if (file.size > MAX_BYTES) throw new Error("ไฟล์ใหญ่เกิน 5MB")
    if (!file.type.startsWith("image/")) throw new Error("ต้องเป็นไฟล์รูปภาพ")

    const supabase = getClient()
    const ext = pickExtension(file)
    const path = `${userId}/${Date.now()}-${crypto.randomUUID()}.${ext}`

    const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
        contentType: file.type,
        upsert: false,
    })
    if (error) throw new Error(`Upload failed: ${error.message}`)

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
}
