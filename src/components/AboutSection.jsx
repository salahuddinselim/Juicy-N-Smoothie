import { motion } from 'framer-motion'

export default function AboutSection({ data }) {
  return (
    <section id="about" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80" alt="Restaurant Interior"
                className="w-full rounded-3xl shadow-2xl object-cover h-72 md:h-96"
                loading="lazy" width={600} height={384} />
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-6 -right-6 bg-gradient-to-r from-primary to-accent text-white p-6 rounded-2xl shadow-lg">
                <p className="font-bold text-3xl">5+</p>
                <p className="text-sm">Years Active</p>
              </motion.div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              <span className="text-secondary dark:text-white">About</span>{' '}
              <span className="text-primary">Us</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
              {data.restaurant.name} brings fresh flavors, handcrafted drinks, premium burgers, pizzas, sandwiches, and coffee together in one modern dining experience.
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Our commitment to quality ingredients and exceptional taste has made us a favorite destination for food lovers seeking a delightful culinary journey.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[{ number: `${data.menu.length}+`, label: 'Menu Items' }, { number: `${data.categories.length - 1}`, label: 'Categories' }, { number: '⭐⭐⭐⭐⭐', label: 'Rating' }].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }} className="text-center">
                  <span className="text-2xl md:text-3xl font-bold text-primary">{stat.number}</span>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
