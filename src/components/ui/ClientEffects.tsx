'use client'

import dynamic from 'next/dynamic'

const CustomCursor = dynamic(
  () => import('./CustomCursor').then((mod) => mod.CustomCursor),
  { ssr: false }
)

const AnimatedBackground = dynamic(
  () => import('./AnimatedBackground').then((mod) => mod.AnimatedBackground),
  { ssr: false }
)

export function ClientEffects() {
  return (
    <>
      <CustomCursor />
      <AnimatedBackground />
    </>
  )
}
