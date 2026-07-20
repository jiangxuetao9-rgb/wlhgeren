import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'

function SkillTag({ name, index, category }) {
  const gradients = [
    'from-primary-500/10 to-primary-600/10 border-primary-500/20 text-primary-300 hover:border-primary-400/40 hover:shadow-primary-500/10',
    'from-accent-purple/10 to-accent-purple/15 border-accent-purple/20 text-purple-300 hover:border-purple-400/40 hover:shadow-purple-500/10',
    'from-accent-cyan/10 to-accent-cyan/15 border-accent-cyan/20 text-cyan-300 hover:border-cyan-400/40 hover:shadow-cyan-500/10',
    'from-accent-orange/10 to-accent-pink/10 border-accent-orange/20 text-orange-300 hover:border-orange-400/40 hover:shadow-orange-500/10',
  ]

  const gradient = gradients[category % gradients.length]

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      className={`inline-block px-4 py-2 rounded-lg border bg-gradient-to-br text-sm font-medium cursor-default transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg ${gradient}`}
    >
      {name}
    </motion.span>
  )
}

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const categoryIcons = ['🎯', '🛠️', '💻', '🧠']
  const categoryColors = [
    'border-primary-500/30',
    'border-accent-purple/30',
    'border-accent-cyan/30',
    'border-accent-orange/30',
  ]

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-glow-center" />
      <div className="absolute inset-0 animated-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 text-green-400 text-sm mb-4">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            SKILLS
          </div>
          <h2 className="section-title">
            专业<span className="gradient-text">技能</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            不止是技能列表，而是创造商业价值的综合能力体系
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-8">
          {profileData.skills.categories.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, x: catIdx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              viewport={{ once: true }}
              className={`glass-card p-6 border-l-2 ${categoryColors[catIdx]}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{categoryIcons[catIdx]}</span>
                <h3 className="text-lg font-semibold text-white">{cat.name}</h3>
                <span className="text-xs text-dark-500 font-mono">
                  {cat.tags.length} skills
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.tags.map((tag, tagIdx) => (
                  <SkillTag key={tag} name={tag} index={tagIdx} category={catIdx} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
