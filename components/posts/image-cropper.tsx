"use client"

import { useRef, useState } from "react"
import ReactCrop, {
    centerCrop,
    makeAspectCrop,
    type Crop,
    type PixelCrop,
} from "react-image-crop"
import "react-image-crop/dist/ReactCrop.css"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

type Props = {
    open: boolean
    src: string | null
    aspect?: number
    onCancel: () => void
    onConfirm: (dataUrl: string) => void
}

function buildInitialCrop(width: number, height: number, aspect: number): Crop {
    return centerCrop(
        makeAspectCrop({ unit: "%", width: 90 }, aspect, width, height),
        width,
        height,
    )
}

async function cropToDataUrl(
    image: HTMLImageElement,
    crop: PixelCrop,
): Promise<string> {
    const scaleX = image.naturalWidth / image.width
    const scaleY = image.naturalHeight / image.height
    const canvas = document.createElement("canvas")
    canvas.width = Math.round(crop.width * scaleX)
    canvas.height = Math.round(crop.height * scaleY)
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("Canvas context unavailable")
    ctx.drawImage(
        image,
        crop.x * scaleX,
        crop.y * scaleY,
        crop.width * scaleX,
        crop.height * scaleY,
        0,
        0,
        canvas.width,
        canvas.height,
    )
    return canvas.toDataURL("image/jpeg", 0.9)
}

export function ImageCropper({ open, src, aspect = 16 / 9, onCancel, onConfirm }: Props) {
    const imgRef = useRef<HTMLImageElement | null>(null)
    const [crop, setCrop] = useState<Crop>()
    const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null)
    const [busy, setBusy] = useState(false)

    function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
        const { width, height } = e.currentTarget
        setCrop(buildInitialCrop(width, height, aspect))
    }

    async function handleConfirm() {
        if (!imgRef.current || !completedCrop?.width || !completedCrop?.height) return
        setBusy(true)
        try {
            const dataUrl = await cropToDataUrl(imgRef.current, completedCrop)
            onConfirm(dataUrl)
        } finally {
            setBusy(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={(v) => !v && onCancel()}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Crop cover image</DialogTitle>
                    <DialogDescription>
                        ลากกรอบเพื่อเลือกพื้นที่ภาพสำหรับใช้เป็น cover
                    </DialogDescription>
                </DialogHeader>

                <div className="flex items-center justify-center bg-muted/40 rounded-2xl p-2 max-h-[60vh] overflow-auto">
                    {src && (
                        <ReactCrop
                            crop={crop}
                            onChange={(_, percentCrop) => setCrop(percentCrop)}
                            onComplete={(c) => setCompletedCrop(c)}
                            aspect={aspect}
                            keepSelection
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                ref={imgRef}
                                src={src}
                                alt="To crop"
                                onLoad={onImageLoad}
                                className="max-h-[55vh] object-contain"
                            />
                        </ReactCrop>
                    )}
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onCancel} disabled={busy}>
                        Cancel
                    </Button>
                    <Button onClick={handleConfirm} disabled={busy || !completedCrop}>
                        {busy ? "Cropping..." : "Use this crop"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
