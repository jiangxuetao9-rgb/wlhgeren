import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'
import AnimatedCounter from './AnimatedCounter'

function VideoCard({ index }) {
  const icons = ['🎬', '🔥', '✨', '💡', '🎯', '📹']
  const titles = ['探店视频系列', '直播间高光切片', '产品种草视频', '品牌故事短片', '用户证言采访', '活动预热视频']
  const stats = ['50万+播放', '32万+播放', '28万+播放', '21万+播放', '18万+播放', '15万+播放']

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="glass-card-hover overflow-hidden cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="aspect-[9/16] bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-60" />
        <span className="text-5xl group-hover:scale-125 transition-transform duration-500">
          {icons[index]}
        </span>
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 rounded-full bg-primary-500/80 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white text-lg">▶</span>
          </div>
        </div>
        {/* Views badge */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs text-white font-mono">
          {stats[index]}
        </div>
      </div>
      {/* Info */}
      <div className="p-3">
        <h4 className="text-sm font-medium text-white group-hover:text-primary-400 transition-colors truncate">
          {titles[index]}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-dark-500">爆款作品</span>
          <span className="text-xs text-green-400">●</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function ContentGrowth() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const cg = profileData.contentGrowth

  return (
    <section id="content" className="relative py-24 md:py-32 overflow-hidden">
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-orange/20 bg-accent-orange/5 text-accent-orange text-sm mb-4">
            <span className="w-2 h-2 bg-accent-orange rounded-full animate-pulse" />
            CONTENT GROWTH
          </div>
          <h2 className="section-title">
            内容<span className="gradient-text-warm">增长</span>能力
          </h2>
          <p className="section-subtitle mx-auto text-center">
            短视频运营 · 爆款打造 · 内容策略
          </p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {cg.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center group hover:bg-white/[0.06] transition-all duration-500"
            >
              <div className="text-3xl md:text-4xl font-bold font-mono gradient-text-warm">
                <AnimatedCounter target={stat.value} />
              </div>
              <div className="text-sm text-dark-400 mt-2 group-hover:text-dark-300 transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Content Wall - Video Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">📱 作品墙</h3>
            <span className="text-xs text-dark-500">展示部分爆款作品</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <VideoCard key={i} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Platform Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 glass-card p-8"
        >
          <h3 className="text-lg font-semibold text-white mb-6">平台运营能力</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {cg.platforms.map((p) => (
              <div key={p.name} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-dark-300 group-hover:text-white transition-colors">{p.name}</span>
                  <span className="text-xs font-mono text-dark-500">{p.level}%</span>
                </div>
                <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${p.level}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-orange via-accent-pink to-accent-purple"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
