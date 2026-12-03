import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import * as motion from "motion/react-client"

import { Button } from "@/components/ui/button"
import { getPublicServices, type PublicService } from "@/lib/api/service"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export async function FeaturedServices() {
  // পাবলিক API শুধু approved সার্ভিস দেয়, নতুনগুলো আগে
  let services: PublicService[] = []
  try {
    services = (await getPublicServices("")).slice(0, 6)
  } catch {
    services = []
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-sm font-medium text-primary">Hand-picked for you</p>
          <h2 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">
            Featured Wedding Services
          </h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            Trusted vendors approved by our team, ready to make your big day
            special.
          </p>
        </div>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/browse-services" />}
        >
          View all services
          <ArrowRight aria-hidden="true" />
        </Button>
      </motion.div>

      {services.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
          No services are available right now. Please check back soon.
        </div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const vendorName = service.vendorName ?? "WedPlan vendor"

            return (
              <motion.article
                key={service._id}
                variants={item}
                whileHover={{ y: -6 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="relative h-52 overflow-hidden bg-muted">
                  {service.images?.[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={service.images[0]}
                      alt={service.serviceName}
                      className="size-full object-cover"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium">
                    {service.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="line-clamp-1 text-lg font-semibold">
                    {service.serviceName}
                  </h3>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden="true" />
                    {service.location}
                  </p>

                  <div className="flex items-center gap-2">
                    {service.vendorImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={service.vendorImage}
                        alt={vendorName}
                        className="size-8 rounded-full border border-border object-cover"
                      />
                    ) : (
                      <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                        {vendorName.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <p className="truncate text-sm text-muted-foreground">
                      by <span className="font-medium text-foreground">{vendorName}</span>
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                    <p className="text-xl font-bold text-primary">
                      ৳{service.price.toLocaleString()}
                    </p>
                    <Button
                      size="sm"
                      nativeButton={false}
                      render={<Link href={`/browse-services/${service._id}`} />}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      )}
    </section>
  )
}