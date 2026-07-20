import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'

function TimelineNode({ item, index, isLast }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const isWork = item.type === 'work'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative pl-10 md:pl-12 pb-10 last:pb-0 group"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[15px] md:left-[19px] top-10 bottom-0 w-px bg-gradient-to-b from-primary-500/50 via-accent-purple/30 to-transparent" />
      )}

      {/* Node dot */}
      <div className={`absolute left-2.5 md:left-3.5 top-1.5 w-4 h-4 rounded-full border-2 ${
        isWork ? 'border-primary-400 bg-primary-500/20' : 'border-accent-purple bg-accent-purple/20'
      } group-hover:scale-125 transition-transform duration-300`}>
        <div className={`absolute inset-1 rounded-full ${isWork ? 'bg-primary-400' : 'bg-accent-purple'} animate-pulse`} />
      </div>

      {/* Content */}
      <div className="glass-card-hover p-5 md:p-6">
        <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
          <div>
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                isWork
                  ? 'bg-primary-500/10 text-primary-300 border border-primary-500/20'
                  : 'bg-accent-purple/10 text-purple-300 border border-accent-purple/20'
              }`}>
                {isWork ? '工作' : '教育'}
              </span>
              <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-primary-300 transition-colors">
                {item.title}
              </h3>
            </div>
          </div>
          <span className="text-sm font-mono text-primary-400 font-medium">{item.year}</span>
        </div>
        <p className="text-dark-400 text-sm mt-2 leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const edu = profileData.education

  return (
    <section id="timeline" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-glow-top" />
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-pink/20 bg-accent-pink/5 text-accent-pink text-sm mb-4">
            <span className="w-2 h-2 bg-accent-pink rounded-full animate-pulse" />
            TIMELINE
          </div>
          <h2 className="section-title">
            成长<span className="gradient-text">经历</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            从大数据专业到直播运营专家的成长之路
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            {profileData.timeline.map((item, i) => (
              <TimelineNode
                key={i}
                item={item}
                index={i}
                isLast={i === profileData.timeline.length - 1}
              />
            ))}
          </div>

          {/* Education & Certificates Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="sticky top-24 space-y-6"
            >
              {/* Education Card */}
              <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary-500/5 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="text-3xl mb-3">🎓</div>
                  <h3 className="text-lg font-bold text-white mb-1">{edu.school}</h3>
                  <p className="text-primary-300 font-medium text-sm">{edu.degree}</p>
                  <p className="text-dark-500 text-sm mt-1">{edu.period}</p>
                </div>
              </div>

              {/* Certificates */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold text-white mb-4">📜 证书 & 资质</h3>
                <div className="space-y-3">
                  {edu.certificates.map((cert, i) => (
                    <motion.div
                      key={cert.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all duration-300 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                        {cert.icon}
                      </span>
                      <span className="text-sm text-dark-200 group-hover:text-white transition-colors">
                        {cert.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="glass-card p-6">
                <h3 className="text-sm font-semibold text-white mb-4">⚡ 职业亮点</h3>
                <div className="space-y-3">
                  {[
                    { label: '直播运营经验', value: '2年' },
                    { label: '操盘GMV规模', value: '1.1亿+' },
                    { label: '从0孵化账号', value: '多个' },
                    { label: 'AI技术应用', value: '深度实践' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                      <span className="text-sm text-dark-400">{item.label}</span>
                      <span className="text-sm font-mono font-bold text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
