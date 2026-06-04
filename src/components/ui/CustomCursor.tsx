'use client'

import { useEffect, useRef, useCallback } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const dotPos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const isVisible = useRef(false)
  const isPointer = useRef(false)
  const isClicking = useRef(false)
  const rafId = useRef<number | undefined>(undefined)

  const animate = useCallback(() => {
    // Dot follows mouse instantly
    dotPos.current.x = mousePos.current.x
    dotPos.current.y = mousePos.current.y

    // Ring follows with smooth easing
    ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15
    ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15

    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px, 0) scale(${isClicking.current ? 0.8 : 1})`
      dotRef.current.style.opacity = isVisible.current ? '1' : '0'
    }

    if (ringRef.current) {
      const scale = isPointer.current ? 1.5 : isClicking.current ? 0.9 : 1
      ringRef.current.style.transform = `translate3d(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px, 0) scale(${scale})`
      ringRef.current.style.opacity = isVisible.current ? '1' : '0'
      ringRef.current.style.borderColor = isPointer.current ? 'rgb(129, 140, 248)' : 'rgba(255, 255, 255, 0.3)'
      ringRef.current.style.backgroundColor = isPointer.current ? 'rgba(129, 140, 248, 0.1)' : 'transparent'
    }

    rafId.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    // Only show custom cursor on desktop
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      isVisible.current = true

      const target = e.target as HTMLElement
      isPointer.current =
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
    }

    const handleMouseLeave = () => { isVisible.current = false }
    const handleMouseEnter = () => { isVisible.current = true }
    const handleMouseDown = () => { isClicking.current = true }
    const handleMouseUp = () => { isClicking.current = false }

    document.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    rafId.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [animate])

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference hidden lg:block will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>

      {/* Cursor ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none hidden lg:block will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="w-10 h-10 rounded-full border border-white/30 transition-colors duration-150" />
      </div>

      {/* Hide default cursor */}
      <style jsx global>{`
        @media (min-width: 1024px) {
          *:not(input):not(textarea):not(select) {
            cursor: none !important;
          }
          input, textarea, select {
            cursor: text !important;
          }
          a, button, [role="button"] {
            cursor: none !important;
          }
        }
      `}</style>
    </>
  )
}
