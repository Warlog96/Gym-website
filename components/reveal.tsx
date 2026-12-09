'use client'
import { LazyMotion, m, useReducedMotion } from 'framer-motion'

const loadFeatures = () => import('./motion-features').then(module => module.default)

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion()
  return <LazyMotion features={loadFeatures}><m.div initial={false} whileInView={reduced ? undefined : { y: [9, 0] }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.35 }}>{children}</m.div></LazyMotion>
}
