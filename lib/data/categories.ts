import { Category } from "@/lib/generated/prisma/client"

export type CategoryOption = {
    value: Category
    slug: string
    label: string
    description: string
}

export const CATEGORIES: CategoryOption[] = [
    {
        value: Category.TECHNOLOGY,
        slug: "technology",
        label: "Technology",
        description: "ข่าวสาร เครื่องมือ และแนวโน้มด้านเทคโนโลยี",
    },
    {
        value: Category.DESIGN,
        slug: "design",
        label: "Design",
        description: "งานออกแบบ UX/UI และศิลปะ visual",
    },
    {
        value: Category.WRITING,
        slug: "writing",
        label: "Writing",
        description: "เทคนิคการเขียน และการเล่าเรื่อง",
    },
    {
        value: Category.LIFESTYLE,
        slug: "lifestyle",
        label: "Lifestyle",
        description: "ไลฟ์สไตล์ สุขภาพ และความเป็นอยู่",
    },
    {
        value: Category.BUSINESS,
        slug: "business",
        label: "Business",
        description: "ธุรกิจ การลงทุน และการเป็นผู้ประกอบการ",
    },
]

const SLUG_TO_VALUE = new Map(CATEGORIES.map((c) => [c.slug, c.value]))
const VALUE_TO_OPTION = new Map(CATEGORIES.map((c) => [c.value, c]))

export function categoryFromSlug(slug: string | null | undefined): Category | null {
    if (!slug) return null
    return SLUG_TO_VALUE.get(slug.toLowerCase()) ?? null
}

export function optionFromValue(value: Category | null | undefined): CategoryOption | null {
    if (!value) return null
    return VALUE_TO_OPTION.get(value) ?? null
}
