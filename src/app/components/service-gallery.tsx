"use client"

// বড় ছবি + নিচে ছোট ছবির সারি। ছোট ছবিতে ক্লিক করলে বড় ছবি বদলায়।

import { useState } from "react"
import { ImageIcon } from "lucide-react"

export function ServiceGallery({
  images,
  name,
}: {
  images: string[]
  name: string
}) {
  const [selected, setSelected] = useState(0)
  const list = images ?? []

  if (list.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-border bg-muted text-muted-foreground sm:h-[420px]">
        <ImageIcon className="size-10" aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className="grid gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={list[selected]}
        alt={name}
        className="h-72 w-full rounded-2xl border border-border object-cover sm:h-[420px]"
      />

      {list.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {list.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show image ${index + 1}`}
              className={`size-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                index === selected
                  ? "border-primary"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}