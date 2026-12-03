import {
  BadgeCheck,
  CalendarCheck,
  Lock,
  MapPin,
  Sparkles,
  Wallet,
} from "lucide-react"
import * as motion from "motion/react-client"

const BENEFITS = [
  {
    icon: BadgeCheck,
    title: "Verified Vendors",
    text: "Every service is reviewed and approved by our team before it goes live.",
  },
  {
    icon: Sparkles,
    title: "Everything in One Place",
    text: "Venues, photography, catering, decoration, styling and fashion, all together.",
  },
  {
    icon: Wallet,
    title: "Clear Pricing",
    text: "See the price upfront on every service, with no hidden surprises.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking Requests",
    text: "Send your event date and details in a minute and track the vendor's response.",
  },
  {
    icon: MapPin,
    title: "Find Vendors Near You",
    text: "Search by category and location to find the right fit for your wedding.",
  },
  {
    icon: Lock,
    title: "Secure Accounts",
    text: "Protected sign-in and role-based access keep your information safe.",
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function WhyChooseWedPlan() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <p className="text-sm font-medium text-primary">The WedPlan difference</p>
        <h2 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">
          Why Choose WedPlan?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          Planning a wedding is big. We make finding and booking the right
          vendors simple.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {BENEFITS.map((benefit) => (
          <motion.div
            key={benefit.title}
            variants={item}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <benefit.icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{benefit.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {benefit.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}