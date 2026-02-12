'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm text-foreground/60"
        >
          <p>
            Built with <span className="font-mono text-primary">Next.js</span> +{' '}
            <span className="font-mono text-primary">Tailwind</span> • {currentYear}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
