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
              Full-stack software engineer with 3 years of experience delivering cloud-integrated web platforms end-to-end,
              building React and Next.js interfaces with FastAPI and Node.js services.
            </p>
            <p>
              I design PostgreSQL schemas with indexing and query optimization, build ETL workflows with data quality validation,
              and deploy production applications on AWS using S3, App Runner, CloudFront, RDS, EventBridge, and SES.
            </p>
            <p>
              I focus on reliable delivery through Docker-based CI/CD, modern UI/UX practices, and observability tooling
              including OpenTelemetry, Prometheus, and Grafana.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
