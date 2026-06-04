'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from 'lucide-react'
import { education } from '@/lib/data'

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              className="inline-block text-primary-400 font-mono text-sm mb-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              {'<Education />'}
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Academic{' '}
              <span className="gradient-text">Background</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Building a strong foundation in computer science and engineering
            </p>
          </div>

          {/* Education Cards */}
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={edu.institution}
                className="card relative overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-primary-500/10 to-transparent pointer-events-none" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                    <div className="flex items-start gap-4">
                      <div className="p-4 glass rounded-xl">
                        <GraduationCap className="w-8 h-8 text-primary-400" />
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
                          {edu.institution}
                        </h3>
                        <p className="text-primary-400 font-medium">
                          {edu.degree} in {edu.field}
                        </p>
                      </div>
                    </div>

                    {/* CGPA Badge */}
                    <div className="flex items-center gap-2 px-4 py-2 glass rounded-xl">
                      <Award className="w-5 h-5 text-yellow-400" />
                      <div>
                        <p className="text-2xl font-bold text-white">{edu.cgpa}</p>
                        <p className="text-xs text-gray-400">CGPA</p>
                      </div>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400 mb-8">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {edu.location}
                    </span>
                  </div>

                  {/* Coursework */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-5 h-5 text-primary-400" />
                      <h4 className="text-white font-semibold">
                        Relevant Coursework
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, courseIndex) => (
                        <motion.span
                          key={course}
                          className="tag"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.4 + courseIndex * 0.05 }}
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
