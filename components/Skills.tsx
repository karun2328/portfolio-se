'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface SkillGroup {
  category: string
  skills: string[]
}

const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    category: 'Backend & APIs',
    skills: ['FastAPI', 'Flask', 'Node.js', 'REST API Design', 'WebSockets', 'JWT/OAuth2'],
  },
  {
    category: 'Frontend Development',
    skills: ['React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI Components'],
  },
  {
    category: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Firebase', 'Redis', 'Indexing & Query Optimization', 'Schema Migrations'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS (S3, App Runner, CloudFront, RDS, EventBridge, SES)', 'EC2', 'Lambda', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    category: 'Testing & Reliability',
    skills: ['Automated Testing', 'Selenium', 'QA Processes', 'Production Deployment Workflows', 'Linux', 'Agile'],
  },
  {
    category: 'AI & Data Tools',
    skills: ['Prompt Engineering', 'GPT-based Automation', 'Pandas', 'Cursor AI', 'OpenTelemetry', 'Prometheus/Grafana'],
  },
  {
    category: 'UI/UX & Tools',
    skills: ['Figma (Wireframes & Prototyping)', 'Leaflet.js', 'Interactive Maps', 'Data Visualization', 'Postman'],
  },
  {
    category: 'Systems & Other',
    skills: ['Microservices Architecture', 'Async Systems', 'ETL Pipeline Design', 'Data Quality Validation', 'Observability', 'Terraform (Familiar)'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              className="bg-muted/30 border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold mb-4 text-primary">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: groupIndex * 0.1 + skillIndex * 0.03 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm font-mono text-foreground/70 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
