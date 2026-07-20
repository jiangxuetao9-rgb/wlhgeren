import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-glow-center" />
      <div className="absolute inset-0 animated-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-purple/20 bg-accent-purple/5 text-accent-purple text-sm mb-4">
              <span className="w-2 h-2 bg-accent-purple rounded-full" />
              ABOUT ME
            </div>
            <h2 className="section-title">
              关于<span className="gradient-text">我</span>
            </h2>
            <p className="section-subtitle mx-auto text-center">
              一个懂流量、懂内容、懂商业转化的互联网运营专家
            </p>
          </motion.div>

          {/* Intro Text */}
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto mb-16">
            <div className="glass-card p-8 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 via-accent-purple to-accent-cyan" />
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-primary-500/5 rounded-full blur-3xl" />
              <p className="text-lg md:text-xl text-dark-200 leading-relaxed">
                {profileData.about.intro}
              </p>
            </div>
          </motion.div>

          {/* Strengths Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {profileData.about.strengths.map((s, i) => (
              <motion.div
                key={s.title}
                variants={itemVariants}
                className="glass-card-hover p-6 group cursor-default"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {s.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  {s.desc}
                </p>
                {/* Bottom accent line */}
                <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-primary-400 to-accent-purple group-hover:w-full transition-all duration-500 rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
