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
  metadataBase: new URL('https://vishnudixit.dev'),
  title: {
    default: 'Vishnu Dixit | Generative AI Engineer',
    template: '%s | Vishnu Dixit',
  },
  description:
    'Generative AI Engineer specializing in LLMs, RAG systems, Multi-Agent workflows, and AI automation. Building intelligent solutions at Siemens. IIIT Pune graduate with expertise in LangChain, FastAPI, and enterprise AI systems.',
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
    'Siemens',
    'IIIT Pune',
    'AI Engineer India',
  ],
  authors: [{ name: 'Vishnu Dixit', url: 'https://vishnudixit.dev' }],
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
    url: 'https://vishnudixit.dev',
    siteName: 'Vishnu Dixit Portfolio',
    title: 'Vishnu Dixit | Generative AI Engineer',
    description:
      'Generative AI Engineer specializing in LLMs, RAG systems, and Multi-Agent workflows. Building intelligent solutions at Siemens.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vishnu Dixit - Generative AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vishnu Dixit | Generative AI Engineer',
    description:
      'Generative AI Engineer specializing in LLMs, RAG systems, and Multi-Agent workflows.',
    images: ['/og-image.png'],
    creator: '@vishnudixit',
  },
  alternates: {
    canonical: 'https://vishnudixit.dev',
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
