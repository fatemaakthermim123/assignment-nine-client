import Image from "next/image"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

// এখানের তথ্যগুলো তোমার আসল তথ্য দিয়ে বদলাও
const CONTACT = {
  email: "support@wedplan.com",
  phone: "+880 1234 567890",
  address: "Dhaka, Bangladesh",
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/browse-services" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Sign Up", href: "/sign-up" },
]

// সোশ্যাল মিডিয়ার ঠিকানাগুলো তোমার আসল পেজের লিংক দিয়ে বদলাও
const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com" },
  { name: "Instagram", href: "https://www.instagram.com" },
  { name: "YouTube", href: "https://www.youtube.com" },
  { name: "LinkedIn", href: "https://www.linkedin.com" },
]

function SocialIcon({ name }: { name: string }) {
  const props = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }

  switch (name) {
    case "Facebook":
      return (
        <svg {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    case "Instagram":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case "YouTube":
      return (
        <svg {...props}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      )
    default:
      return (
        <svg {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
  }
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* লোগো ও সংক্ষিপ্ত বর্ণনা */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="WedPlan logo" width={36} height={36} />
            <span className="font-heading text-xl font-bold">WedPlan</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            WedPlan helps you find and book trusted wedding vendors, from venues
            and photographers to caterers and designers, all in one place.
          </p>
        </div>

        {/* গুরুত্বপূর্ণ লিংক */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* যোগাযোগ */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide">
            Contact Us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-primary"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-primary"
              >
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{CONTACT.address}</span>
            </li>
          </ul>
        </div>

        {/* সোশ্যাল মিডিয়া */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide">
            Follow Us
          </h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Stay updated with wedding ideas and new vendors.
          </p>
          <div className="mt-4 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <SocialIcon name={social.name} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* কপিরাইট */}
      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-7xl px-4 py-5 text-center text-sm text-muted-foreground sm:px-6">
          © 2026 WedPlan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}