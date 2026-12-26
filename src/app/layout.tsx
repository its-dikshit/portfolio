import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { ClientEffects } from '@/components/ui/ClientEffects'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://potfoliovishnu.vercel.app'),
  title: {
    default: 'Vishnu Dixit | AI & Full-Stack Engineer',
    template: '%s | Vishnu Dixit',
  },
  description:
    'AI & Full-Stack Engineer building LLM-powered agents, intelligent applications, reliable APIs and automation. Explore my projects, technical skills and coding profiles.',
  keywords: [
    'Vishnu Dixit',
    'Generative AI Engineer',
    'LLM Engineer',
    'RAG Systems',
    'Multi-Agent AI',
    'LangChain Developer',
    'FastAPI Developer',
    'AI Automation',
    'Machine Learning Engineer',
    'Python Developer',
    'Full-Stack Engineer',
    'React',
    'Next.js',
    'IIIT Pune',
    'AI Engineer India',
  ],
  authors: [{ name: 'Vishnu Dixit', url: 'https://potfoliovishnu.vercel.app' }],
  creator: 'Vishnu Dixit',
  publisher: 'Vishnu Dixit',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://potfoliovishnu.vercel.app',
    siteName: 'Vishnu Dixit Portfolio',
    title: 'Vishnu Dixit | AI & Full-Stack Engineer',
    description:
      'AI & Full-Stack Engineer focused on LLM-powered agents, RAG, modern web applications and automation.',
  },
  twitter: {
    card: 'summary',
    title: 'Vishnu Dixit | AI & Full-Stack Engineer',
    description:
      'AI & Full-Stack Engineer focused on Generative AI, full-stack applications and automation.',
  },
  alternates: {
    canonical: 'https://potfoliovishnu.vercel.app',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans noise-bg`}
      >
        <ClientEffects />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
