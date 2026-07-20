import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { profileData } from '../data/profile'
import AnimatedCounter from './AnimatedCounter'
import { DashboardChart, SkillsRadar } from './GrowthChart'

function MetricCard({ metric, index }) {
  const isUp = metric.trend === 'up'
  const changeColor = metric.label === '退款率降低' ? 'text-green-400' : (isUp ? 'text-green-400' : 'text-red-400')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="glass-card p-5 group hover:bg-white/[0.06] transition-all duration-500 relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-primary-500/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative">
        <div className="text-xs text-dark-400 mb-2 font-medium tracking-wide uppercase">{metric.label}</div>
        <div className="text-3xl md:text-4xl font-bold font-mono text-white mb-2">
          <AnimatedCounter target={metric.value} />
        </div>
        <div className={`flex items-center gap-1 text-sm ${changeColor} font-medium`}>
          <span>{isUp ? '↑' : '↓'}</span>
          <span>{metric.change}</span>
          <span className="text-dark-500 text-xs ml-1">vs 上期</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function DataDashboard() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const ds = profileData.dataSkills

  return (
    <section id="data" className="relative py-24 md:py-32 overflow-hidden">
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan text-sm mb-4">
            <span className="w-2 h-2 bg-accent-cyan rounded-full animate-pulse" />
            DATA & AI
          </div>
          <h2 className="section-title">
            数据<span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan to-primary-400">驱动</span>增长
          </h2>
          <p className="section-subtitle mx-auto text-center">
            以数据为导向，用AI赋能，让每一个运营决策都有据可依
          </p>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* KPI Cards */}
          <div className="lg:col-span-1 grid grid-cols-2 gap-4">
            {ds.dashboardCards.map((card, i) => (
              <MetricCard key={card.label} metric={card} index={i} />
            ))}
          </div>

          {/* Chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">📊 运营数据趋势（周度）</h3>
              <span className="text-xs text-dark-500 font-mono">点击率 & 访购率</span>
            </div>
            <div className="h-64">
              <DashboardChart />
            </div>
          </div>
        </div>

        {/* Tools & Skills */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* AI Tools Radar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h3 className="text-sm font-semibold text-white mb-4">🤖 数据分析 & AI工具能力</h3>
            <SkillsRadar />
          </motion.div>

          {/* AI Optimization Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="glass-card p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">⚡ AI播优化模型</h3>
              <p className="text-dark-400 text-sm leading-relaxed mb-4">
                将AI技术深度应用于直播运营，搭建智能脚本生成、自动排品、实时数据监控系统，
                实现直播间智能化运营，显著提升人效和转化效果。
              </p>
              <div className="space-y-3">
                {[
                  { label: 'AI脚本生成效率', value: '+200%' },
                  { label: '爆品命中率提升', value: '+73%' },
                  { label: '直播时长覆盖', value: '500+场' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                    <span className="text-sm text-dark-400">{item.label}</span>
                    <span className="text-sm font-mono font-bold text-accent-cyan">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Flow */}
            <div className="mt-6 flex items-center gap-2 text-xs">
              {['数据采集', '清洗分析', '模型训练', '策略输出', '效果复盘'].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="px-2.5 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-300 whitespace-nowrap">
                    {step}
                  </div>
                  {i < 4 && <span className="text-dark-600">→</span>}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
