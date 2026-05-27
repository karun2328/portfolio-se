'use client'

import { motion } from 'framer-motion'

const highlightChips = [
  'React + Next.js + Tailwind',
  'FastAPI + Node.js + PostgreSQL',
  'AWS App Runner + CloudFront + CI/CD',
]

const impactMetrics = [
  { label: 'Production data issues', value: '-40%' },
  { label: 'Data scale supported', value: 'Millions' },
  { label: 'Core focus', value: 'Full-Stack' },
]

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
                Purna Satya Karun{' '}
                <span className="text-primary">Saride</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl text-foreground/80 font-medium mb-6">
                Full-Stack Software Engineer (Web Platforms)
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-foreground/70 leading-relaxed max-w-2xl"
            >
              Full-stack software engineer with 3+ years of experience building and deploying cloud-integrated web applications end-to-end:
              React and Next.js frontends, FastAPI and Node.js backends, PostgreSQL databases, and AWS production infrastructure.
            </motion.p>

            {/* Highlight Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              {highlightChips.map((chip, index) => (
                <motion.div
                  key={chip}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm font-mono hover:border-primary/50 transition-colors"
                >
                  {chip}
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#experience"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                aria-label="View experience section"
              >
                View Experience
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:pl-12"
          >
            <div className="bg-muted/30 border border-border rounded-xl p-8 space-y-6 backdrop-blur-sm">
              <h3 className="text-lg font-semibold mb-6 text-foreground/90">Impact Metrics</h3>
              {impactMetrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-foreground/60 font-medium">{metric.label}</span>
                    <span className="text-2xl font-bold text-primary font-mono">{metric.value}</span>
                  </div>
                  <div className="h-1 bg-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                      className="h-full bg-primary"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
