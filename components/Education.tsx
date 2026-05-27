'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface EducationItem {
  institution: string
  degree: string
  graduationDate: string
  gpa: string
}

const education: EducationItem[] = [
  {
    institution: 'University of Nevada, Reno',
    degree: 'MS Computer Science',
    graduationDate: 'Dec 2025',
    gpa: '3.87/4.00',
  },
  {
    institution: 'SASI Institute of Technology and Engineering, Tadepalligudem, AP, India',
    degree: 'Bachelors of Technology in Computer Science Engineering',
    graduationDate: 'May 2023',
    gpa: '3.20/4.00',
  },
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/10">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-16"
        >
          Education
        </motion.h2>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-muted/30 border border-border rounded-xl p-6 sm:p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-lg text-primary font-medium mb-2">{edu.institution}</p>
                </div>
                <div className="text-sm text-foreground/60 font-mono mt-2 sm:mt-0">
                  {edu.graduationDate}
                </div>
              </div>
              <div className="text-sm text-foreground/70">
                GPA: <span className="font-mono font-semibold">{edu.gpa}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
