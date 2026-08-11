import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../lib/useLanguage'
import { HeroMark } from '../components/HeroMark'

export function Hero() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      id="hero"
      className="hero"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <HeroMark fullName={t.hero.titleLine1} />

      <a href="#sobre" className="hero__scroll-cue">
        <span>{t.hero.scrollCue}</span>
        <ChevronDown size={16} strokeWidth={1.5} />
      </a>
    </motion.section>
  )
}
