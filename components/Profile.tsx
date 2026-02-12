'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Profile() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="profile" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold mb-8">Profile</h2>
          <div className="prose prose-invert max-w-none space-y-4 text-foreground/80 leading-relaxed">
            <p>
              I build backend services in Python, focusing on API design with FastAPI and optimizing 
              PostgreSQL databases through strategic indexing and filtering for low-latency retrieval.
            </p>
            <p>
              I implement comprehensive observability practices including structured logging, metrics 
              collection, and monitoring to ensure system reliability and performance. My deployments 
              are containerized and run on AWS infrastructure, leveraging CI/CD pipelines for efficient 
              and reliable releases.
            </p>
            <p>
              I approach engineering with a focus on clean architecture, maintainable code, and 
              production-ready systems that scale.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
