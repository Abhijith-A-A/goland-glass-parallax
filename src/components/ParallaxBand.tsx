import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '../lib/utils'

interface ParallaxBandProps {
  image: string
  alt: string
  children: React.ReactNode
  className?: string
  strength?: number
  priority?: boolean
}

/**
 * Full-bleed scroll parallax photo band. Frosted glass panels placed inside
 * actually refract and blur real high-contrast photography as the user scrolls.
 */
export function ParallaxBand({
  image,
  alt,
  children,
  className,
  strength = 72,
  priority = false,
}: ParallaxBandProps) {
  const ref = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-strength, strength]
  )

  return (
    <section
      ref={ref}
      className={cn('relative overflow-hidden', className)}
    >
      <motion.img
        src={image}
        alt={alt}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ y, scale: 1.18 }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/35"
      />
      <div className="relative z-10 h-full">{children}</div>
    </section>
  )
}
