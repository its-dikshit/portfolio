'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, BookOpen, Code2 } from 'lucide-react'
import { personalInfo, navItems } from '@/lib/data'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
    { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
    { icon: Code2, href: personalInfo.social.leetcode, label: 'LeetCode' },
    { icon: BookOpen, href: personalInfo.social.takeuforward, label: 'TakeUForward' },
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ]

  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <motion.a
              href="#"
              className="text-2xl font-bold gradient-text inline-block"
              whileHover={{ scale: 1.05 }}
            >
              Vishnu Dixit
            </motion.a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              AI & Full-Stack Engineer building intelligent applications, scalable APIs and automation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Get in Touch</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p>{personalInfo.email}</p>
              <p>{personalInfo.location}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 glass rounded-lg text-gray-400 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Vishnu Dixit. All rights reserved.
          </p>
          <motion.a
            href={personalInfo.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
            whileHover={{ x: 3 }}
          >
            LeetCode Profile
            <ExternalLink className="w-3 h-3" />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
