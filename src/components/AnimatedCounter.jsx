import { useState, useEffect, useRef } from 'react'
import { useInView } from 'react-intersection-observer'

export default function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2000, className = '' }) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  // Parse the target value (e.g., "1.1亿+" -> 1.1, "88万" -> 88, "300+" -> 300, "1:5.8" -> special)
  const parseTarget = (t) => {
    if (typeof t === 'number') return { num: t, suffix: '' }
    const str = String(t)
    // Handle ratio like "1:5.8"
    if (str.includes(':')) return { num: null, display: str }
    // Extract number
    const match = str.match(/^([\d.]+)/)
    if (match) {
      const num = parseFloat(match[1])
      const remaining = str.slice(match[0].length)
      return { num, suffix: remaining }
    }
    return { num: 0, suffix: '' }
  }

  const { num, display } = parseTarget(target)

  useEffect(() => {
    if (inView && !hasAnimated && num !== null) {
      setHasAnimated(true)
      const startTime = Date.now()
      const startVal = 0

      const tick = () => {
        const elapsed = Date.now() - startTime
        const progress = Math.min(elapsed / duration, 1)
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = startVal + (num - startVal) * eased
        setCount(current)

        if (progress < 1) {
          requestAnimationFrame(tick)
        } else {
          setCount(num)
        }
      }
      requestAnimationFrame(tick)
    }
  }, [inView, hasAnimated, num, duration])

  const formatNumber = (n) => {
    if (n >= 10000) {
      return (n / 10000).toFixed(1) + '万'
    }
    if (n >= 1000) {
      return n.toLocaleString('zh-CN')
    }
    if (Number.isInteger(n)) {
      return n.toLocaleString('zh-CN')
    }
    return n.toFixed(1)
  }

  if (display) {
    return (
      <span ref={ref} className={`data-number ${className}`}>
        {display}
      </span>
    )
  }

  return (
    <span ref={ref} className={`data-number ${className}`}>
      {prefix}{hasAnimated ? formatNumber(count) : '0'}{suffix}
    </span>
  )
}

export function AnimatedStatCard({ label, value, suffix = '', icon, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <div
      ref={ref}
      className={`glass-card p-5 transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-3xl md:text-4xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-white to-primary-300">
        <AnimatedCounter target={value} suffix={suffix} />
      </div>
      <div className="text-dark-400 text-sm mt-1">{label}</div>
    </div>
  )
}
