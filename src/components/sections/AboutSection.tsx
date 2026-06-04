'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Zap, Target, Lightbulb } from 'lucide-react'
import { personalInfo } from '@/lib/data'

const highlights = [
  {
    icon: Zap,
    title: 'Fast Learner',
    description: 'Quickly adapt to new technologies and frameworks',
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'Focus on delivering measurable business impact',
  },
  {
    icon: Lightbulb,
    title: 'Innovative',
    description: 'Finding creative solutions to complex problems',
  },
  {
    icon: Sparkles,
    title: 'Detail-Oriented',
    description: 'Commitment to clean, maintainable code',
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative">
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
              {'<About />'}
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Get to know{' '}
              <span className="gradient-text">me</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A passionate engineer transforming ideas into intelligent systems
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="prose prose-invert prose-lg">
                <p className="text-gray-300 leading-relaxed">
                  {personalInfo.bio}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  {personalInfo.longBio}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {[
                  { value: '2+', label: 'Years Experience' },
                  { value: '350+', label: 'Problems Solved' },
                  { value: '10+', label: 'Projects Built' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center p-4 glass rounded-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="card group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="p-3 glass rounded-xl w-fit mb-4 group-hover:bg-primary-500/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
