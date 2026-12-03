"use client"

import { useRef, useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"

import { authClient } from "@/lib/auth-client"

const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB

function uploadImageToImgbb(file: File) {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY
  if (!apiKey) {
    return Promise.reject(new Error("MISSING_IMGBB_API_KEY"))
  }

  const body = new FormData()
  body.append("image", file)

  return fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body,
  })
    .then((response) => response.json())
    .then((data) => {
      if (!data?.data?.url) {
        throw new Error("IMGBB_UPLOAD_FAILED")
      }
      return data.data.url as string
    })
}

export function ProfileSettingsForm() {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user
  const fileInputRef = useRef<HTMLInputElement>(null)

  // null মানে ইউজার এখনো কিছু বদলায়নি, তখন সেশনের আসল মান দেখানো হয়
  const [name, setName] = useState<string | null>(null)
  const [newImage, setNewImage] = useState<File | null>(null)
  const [newPreview, setNewPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const nameValue = name ?? user?.name ?? ""
  const imageSrc = newPreview ?? user?.image ?? null

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      toast.add({
        type: "error",
        title: "Invalid file",
        description: "Please choose an image file.",
      })
      return
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.add({
        type: "error",
        title: "Image too large",
        description: "Please choose an image smaller than 5MB.",
      })
      return
    }

    if (newPreview) {
      URL.revokeObjectURL(newPreview)
    }
    setNewImage(file)
    setNewPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = nameValue.trim()
    if (!trimmedName) {
      toast.add({
        type: "error",
        title: "Name required",
        description: "Please enter your name.",
      })
      return
    }

    setSaving(true)

    // নতুন ছবি বাছাই করা থাকলে আগে আপলোড
    let imageUrl = user?.image ?? undefined
    if (newImage) {
      try {
        imageUrl = await toast.promise(uploadImageToImgbb(newImage), {
          loading: "Uploading profile photo…",
          success: "Profile photo uploaded",
          error: "Image upload failed",
        })
      } catch {
        setSaving(false)
        return
      }
    }

    try {
      const { error } = await authClient.updateUser({
        name: trimmedName,
        ...(imageUrl ? { image: imageUrl } : {}),
      })
      if (error) throw new Error(error.message || "Could not update profile")

      toast.add({ type: "success", title: "Profile updated" })

      if (newPreview) {
        URL.revokeObjectURL(newPreview)
      }
      setName(null)
      setNewImage(null)
      setNewPreview(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not update profile",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Profile Settings</h1>
        <p className="text-muted-foreground">
          Update your name and profile photo.
        </p>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Your profile</CardTitle>
          <CardDescription>
            Your email is used to identify your account, so it can&apos;t be changed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isPending ? (
            <div className="h-64 animate-pulse rounded-lg bg-muted" />
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5">
              {/* প্রোফাইল ছবি */}
              <div className="flex items-center gap-4">
                {imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imageSrc}
                    alt="Profile photo"
                    className="size-20 rounded-full border border-border object-cover"
                  />
                ) : (
                  <span className="flex size-20 items-center justify-center rounded-full bg-secondary text-2xl font-semibold text-secondary-foreground">
                    {(user?.name ?? "U").charAt(0).toUpperCase()}
                  </span>
                )}
                <div className="flex flex-col gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Change photo
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    JPG or PNG, up to 5MB
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </div>

              {/* নাম */}
              <div className="grid gap-2">
                <Label htmlFor="profileName">Name</Label>
                <InputGroup className="bg-card">
                  <InputGroupInput
                    id="profileName"
                    type="text"
                    className="text-foreground"
                    value={nameValue}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </InputGroup>
              </div>

              {/* ইমেইল (শুধু দেখার জন্য) */}
              <div className="grid gap-2">
                <Label htmlFor="profileEmail">Email</Label>
                <InputGroup className="bg-muted">
                  <InputGroupInput
                    id="profileEmail"
                    type="email"
                    className="text-muted-foreground"
                    value={user?.email ?? ""}
                    readOnly
                    disabled
                  />
                </InputGroup>
              </div>

              <div>
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving…" : "Save changes"}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}