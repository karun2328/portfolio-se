'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface ExperienceItem {
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  bullets: string[]
  tags: string[]
}

const experiences: ExperienceItem[] = [
  {
    company: 'Saatvik Advisors',
    role: 'Senior Full-Stack Engineer',
    location: 'Remote',
    startDate: 'May 2025',
    endDate: 'Dec 2025',
    bullets: [
      'Built and owned an internal network data platform and monitoring dashboard with a React/Next.js frontend and FastAPI backend for real-time TCP/IP and OSI Layer 3 telemetry.',
      'Deployed the platform on AWS using S3, App Runner, CloudFront, RDS PostgreSQL, EventBridge, and SES for anomaly alerts and automated workflows.',
      'Designed PostgreSQL schemas for high-volume telemetry with indexing and query optimization for fast dashboard queries across millions of records.',
      'Built interactive dashboards with React, Tailwind CSS, and Leaflet.js including live charts, filterable tables, and drill-down interfaces.',
      'Maintained Docker and GitHub Actions CI/CD pipelines with automated testing and zero-downtime deployments.',
    ],
    tags: ['React', 'Next.js', 'FastAPI', 'PostgreSQL', 'AWS', 'Leaflet.js', 'Docker', 'GitHub Actions'],
  },
  {
    company: 'UPSELL LLC',
    role: 'Full-Stack Software Engineer',
    location: 'Remote',
    startDate: 'Feb 2025',
    endDate: 'May 2025',
    bullets: [
      'Developed full-stack applications using React and Node.js',
      'Built responsive user interfaces with modern frontend frameworks',
      'Integrated frontend and backend systems for seamless user experience',
      'Collaborated on feature development and code reviews',
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
  },
  {
    company: 'Eficens Systems',
    role: 'Software Engineer',
    location: 'Remote',
    startDate: 'Feb 2021',
    endDate: 'Dec 2023',
    bullets: [
      'Built full-stack web applications with React frontends and Python/Node.js backends, including REST APIs and PostgreSQL schemas with indexing and optimization.',
      'Developed ETL pipelines and data transformation workflows with data quality checks, schema validation, and anomaly detection that reduced production data issues by 40%.',
      'Built responsive frontend dashboards and visualization interfaces with filterable tables and real-time updating views.',
      'Implemented JWT-based authentication, role-based access control, and secure session management across multiple applications.',
      'Collaborated with cross-functional teams, contributed UI components, code reviews, and technical documentation.',
    ],
    tags: ['React', 'Node.js', 'Python', 'PostgreSQL', 'ETL', 'AWS EC2', 'Docker', 'CI/CD'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/10">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={`${exp.company}-${exp.role}-${index}`} experience={exp} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ experience, index, isInView }: { experience: ExperienceItem; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-muted/30 border border-border rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
        <div className="mb-4 sm:mb-0">
          <h3 className="text-2xl font-bold mb-1">{experience.role}</h3>
          <p className="text-lg text-primary font-medium mb-2">{experience.company}</p>
          <p className="text-sm text-foreground/60">{experience.location}</p>
        </div>
        <div className="text-sm text-foreground/60 font-mono">
          {experience.startDate} - {experience.endDate}
        </div>
      </div>

      <ul className="space-y-2 mb-6 list-disc list-inside text-foreground/80">
        {experience.bullets.map((bullet, i) => (
          <li key={i} className="text-sm sm:text-base">{bullet}</li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {experience.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-background border border-border rounded-full text-xs font-mono text-foreground/70 hover:border-primary/50 hover:text-primary transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
