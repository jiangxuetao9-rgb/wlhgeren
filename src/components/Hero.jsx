import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'
import AnimatedCounter, { AnimatedStatCard } from './AnimatedCounter'
import photoImg from '../assets/photo.png'

function FloatingParticle({ delay = 0, x, y, size = 2 }) {
  return (
    <motion.div
      className="absolute rounded-full bg-primary-400/30"
      style={{ width: size, height: size, left: x, top: y }}
      animate={{
        y: [0, -20, 0],
        opacity: [0, 0.8, 0],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  )
}

export default function Hero() {
  const { ref: titleRef, inView: titleInView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [particles, setParticles] = useState([])
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const pts = Array.from({ length: 30 }, () => ({
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3,
    }))
    setParticles(pts)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-glow-top" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Glow Orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-primary-500 -top-40 -right-40" />
      <div className="glow-orb w-[400px] h-[400px] bg-accent-purple bottom-20 -left-20" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
        <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-purple to-transparent" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-400/50 to-transparent" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent-purple/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Photo & Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Photo Card */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary-500 via-accent-purple to-accent-cyan rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden border-2 border-white/10 bg-dark-800">
                {imgError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-dark-800">
                    <div className="text-6xl mb-3">👩‍💼</div>
                    <div className="text-dark-400 text-sm">个人照片</div>
                  </div>
                ) : (
                  <img
                    src={photoImg}
                    alt="王丽华"
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                )}
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/50 to-transparent pointer-events-none" />
              </div>
              {/* Status badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-dark-900 border border-primary-500/30 rounded-full text-xs font-medium text-primary-300 whitespace-nowrap backdrop-blur-md">
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                开放合作机会
              </div>
            </div>

            {/* Quick Highlights */}
            <div className="grid grid-cols-2 gap-3 mt-8 w-full max-w-sm">
              {profileData.highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="glass-card px-4 py-3 flex items-center gap-3"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    i === 0 ? 'bg-primary-400' : i === 1 ? 'bg-green-400' : i === 2 ? 'bg-accent-purple' : 'bg-accent-cyan'
                  }`} />
                  <div>
                    <div className="text-xs text-dark-400">{h.label}</div>
                    <div className="text-sm font-semibold text-white">{h.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Name, Title & Data Cards */}
          <div className="text-center lg:text-left" ref={titleRef}>
            {/* Title Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-300 text-sm mb-6"
            >
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              直播运营增长专家
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight mb-4"
            >
              <span className="gradient-text">{profileData.name}</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-dark-300 font-medium mb-3"
            >
              {profileData.title}
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-dark-400 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              「 {profileData.tagline} 」
            </motion.p>

            {/* Stat Cards Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {profileData.heroStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 text-center group hover:bg-white/[0.06] hover:border-primary-500/20 transition-all duration-500"
                >
                  <div className="text-lg mb-1">{stat.icon}</div>
                  <div className="text-2xl md:text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-b from-white to-dark-300">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-dark-400 mt-1 group-hover:text-dark-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-purple rounded-full text-sm font-semibold text-white hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:scale-105"
              >
                查看项目案例 →
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-6 py-3 border border-white/10 rounded-full text-sm font-semibold text-white hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300"
              >
                了解更多
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-dark-500">向下滚动</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-dark-600 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-dark-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
