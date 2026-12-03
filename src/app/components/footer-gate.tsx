"use client"

import { usePathname } from "next/navigation"

import { Footer } from "@/app/components/footer"

// ড্যাশবোর্ডের পেজে ফুটার দেখাবে না, বাকি সব পেজে দেখাবে
export function FooterGate() {
  const pathname = usePathname()

  if (pathname.startsWith("/dashboard")) {
    return null
  }

  return <Footer />
}