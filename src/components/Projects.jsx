import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'
import AnimatedCounter from './AnimatedCounter'
import GrowthChart from './GrowthChart'

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass-card overflow-hidden group"
    >
      {/* Header */}
      <div className="p-6 md:p-8 border-b border-white/[0.04]">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-medium text-primary-300">
                {project.name}
              </span>
            </div>
            <p className="text-dark-300 text-sm leading-relaxed max-w-2xl mt-3">
              {project.description}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {project.metrics.map((m, i) => (
            <div
              key={m.label}
              className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] group/metric hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="text-2xl md:text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-b from-white to-primary-300">
                <AnimatedCounter target={m.value} />
              </div>
              <div className="text-xs text-dark-400 mt-1">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Highlights + Chart */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-dark-300 mb-3">项目亮点</h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-dark-400">
                  <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-48 rounded-xl bg-white/[0.02] border border-white/[0.04] overflow-hidden">
            <GrowthChart data={project.metrics} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-glow-top" />
      <div className="absolute inset-0 animated-grid" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-300 text-sm mb-4">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            PROJECTS
          </div>
          <h2 className="section-title">
            项目<span className="gradient-text">案例</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            不是简单的工作经历，而是一个个创造商业价值的项目故事
          </p>
        </motion.div>

        {/* Company Sections */}
        <div className="space-y-16">
          {profileData.projects.map((company, idx) => (
            <div key={idx}>
              {/* Company Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-2xl">
                  {company.logo}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{company.company}</h3>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-primary-400 text-sm font-medium">{company.role}</span>
                    <span className="w-1 h-1 bg-dark-600 rounded-full" />
                    <span className="text-dark-500 text-sm">{company.period}</span>
                  </div>
                </div>
              </motion.div>

              {/* Project Cards */}
              <div className="space-y-6">
                {company.projects.map((project, pIdx) => (
                  <ProjectCard key={pIdx} project={project} index={pIdx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
