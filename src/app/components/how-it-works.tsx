import { BadgeCheck, CalendarCheck, Heart, Search } from "lucide-react"
import * as motion from "motion/react-client"

const STEPS = [
  {
    icon: Search,
    title: "Browse Services",
    text: "Explore approved vendors by category, location, and price.",
  },
  {
    icon: CalendarCheck,
    title: "Request a Booking",
    text: "Pick a service and send your event date and details.",
  },
  {
    icon: BadgeCheck,
    title: "Vendor Confirms",
    text: "The vendor reviews your request and accepts it.",
  },
  {
    icon: Heart,
    title: "Enjoy Your Day",
    text: "Relax while your chosen vendors take care of the details.",
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function HowItWorks() {
  return (
    <section className="bg-muted/40 py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-medium text-primary">Simple and stress-free</p>
          <h2 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">
            How WedPlan Works
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              variants={item}
              className="relative rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <span className="absolute -top-3 left-1/2 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {index + 1}
              </span>
              <span className="mx-auto mt-2 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <step.icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}