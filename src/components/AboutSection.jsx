import { useEffect, useRef } from 'react'
import { m, useInView, useMotionValue, useTransform, animate } from 'framer-motion'

function CountUp({ target, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, latest => `${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, target, { duration: 1.2, ease: 'easeOut' })
    return controls.stop
  }, [inView, target, count])

  return <m.span ref={ref}>{rounded}</m.span>
}

export default function AboutSection({ data }) {
  return (
    <section id="about" className="pt-16 pb-28 md:pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <m.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80" alt="Restaurant Interior"
                className="w-full rounded-3xl shadow-2xl object-cover h-72 md:h-96"
                loading="lazy" width={600} height={384} />
              <m.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-primary to-accent text-white p-6 rounded-2xl shadow-lg">
                <p className="font-bold text-3xl">5+</p>
                <p className="text-sm">Years Active</p>
              </m.div>
            </div>
          </m.div>
          <m.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              <span className="text-secondary dark:text-white">About</span>{' '}
              <span className="text-primary">Us</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              {data.restaurant.name} serves wood-fired pizza, fried chicken, ramen, and Dhaka street-food staples like fuska and singara from one counter in {data.restaurant.location}.
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Everything on the menu is cooked to order, not held under a heat lamp. A pizza at 8pm on a Friday tastes the same as one at noon on a Tuesday.
            </p>
            <div className="grid grid-cols-3 gap-6">
              <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
                <span className="text-2xl md:text-3xl font-bold text-primary"><CountUp target={data.menu.length} suffix="+" /></span>
                <p className="text-sm text-gray-500">Menu Items</p>
              </m.div>
              <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.1 }} className="text-center">
                <span className="text-2xl md:text-3xl font-bold text-primary"><CountUp target={data.categories.length - 1} /></span>
                <p className="text-sm text-gray-500">Categories</p>
              </m.div>
              <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.2 }} className="text-center">
                <span className="text-2xl md:text-3xl font-bold text-primary">Fresh</span>
                <p className="text-sm text-gray-500">Cooked to Order</p>
              </m.div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}
