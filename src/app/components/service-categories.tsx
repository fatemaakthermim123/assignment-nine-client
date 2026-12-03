import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import * as motion from "motion/react-client"

// এখানে প্রতিটা ক্যাটাগরির ছবির নাম তোমার public ফোল্ডারের আসল নাম দিয়ে বদলাও
const CATEGORIES = [
  { name: "Photography & Videography", image: "/photography.jpg" },
  { name: "Wedding Venues", image: "/wedding-venue.jpg" },
  { name: "Decoration & Florist", image: "/decoration.jpg" },
  { name: "Catering Services", image: "/catering.jpg" },
  { name: "Makeup & Styling", image: "/makeup.jpg" },
  { name: "Wedding Fashion", image: "/wedding-fashion.jpg" },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function ServiceCategories() {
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
          <p className="text-sm font-medium text-primary">Explore by category</p>
          <h2 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">
            Wedding Service Categories
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Everything you need for your wedding, grouped so you can find the
            right vendor faster.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CATEGORIES.map((category) => (
            <motion.div key={category.name} variants={item} whileHover={{ y: -6 }}>
              <Link
                href={`/browse-services?category=${encodeURIComponent(category.name)}`}
                className="group relative block h-64 overflow-hidden rounded-2xl border border-border"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 text-white">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-white/40">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}