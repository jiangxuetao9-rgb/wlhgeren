import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

// Simulated growth data
const generateGrowthData = () => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  return months.map((m, i) => ({
    month: m,
    GMV: Math.floor(200 + Math.pow(i, 2.2) * 8 + Math.random() * 100),
    followers: Math.floor(1 + Math.pow(i, 1.8) * 1.5 + Math.random() * 5),
  }))
}

export default function GrowthChart({ data }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [chartData, setChartData] = useState([])
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setChartData(generateGrowthData())
  }, [])

  useEffect(() => {
    if (inView) {
      setTimeout(() => setAnimated(true), 300)
    }
  }, [inView])

  const gradientColors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981']

  return (
    <div ref={ref} className="w-full h-full p-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={animated ? chartData : chartData.map(d => ({ ...d, GMV: 0, followers: 0 }))}>
          <defs>
            <linearGradient id="gmvGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="followersGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.06)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              borderRadius: '12px',
              backdropFilter: 'blur(20px)',
              fontSize: '12px',
            }}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Area
            type="monotone"
            dataKey="GMV"
            stroke="#6366f1"
            strokeWidth={2}
            fill="url(#gmvGradient)"
            dot={false}
            animationDuration={2000}
          />
          <Area
            type="monotone"
            dataKey="followers"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill="url(#followersGradient)"
            dot={false}
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function DashboardChart() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (inView) setTimeout(() => setAnimated(true), 300)
  }, [inView])

  const data = [
    { name: '周一', 点击率: 6.2, 访购率: 5.1 },
    { name: '周二', 点击率: 7.1, 访购率: 5.8 },
    { name: '周三', 点击率: 7.8, 访购率: 6.3 },
    { name: '周四', 点击率: 8.2, 访购率: 7.1 },
    { name: '周五', 点击率: 8.5, 访购率: 7.9 },
    { name: '周六', 点击率: 9.1, 访购率: 8.3 },
    { name: '周日', 点击率: 7.5, 访购率: 6.8 },
  ]

  return (
    <div ref={ref} className="w-full h-full p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={animated ? data : data.map(d => ({ ...d, 点击率: 0, 访购率: 0 }))}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
          <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
          <Tooltip
            contentStyle={{
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              borderRadius: '12px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="点击率" fill="#6366f1" radius={[4, 4, 0, 0]} animationDuration={1500} />
          <Bar dataKey="访购率" fill="#8b5cf6" radius={[4, 4, 0, 0]} animationDuration={1500} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SkillsRadar() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (inView) setTimeout(() => setAnimated(true), 300)
  }, [inView])

  const skills = [
    { name: '直播运营', level: 95, color: '#6366f1' },
    { name: '内容策划', level: 90, color: '#8b5cf6' },
    { name: '数据分析', level: 85, color: '#06b6d4' },
    { name: '短视频增长', level: 88, color: '#10b981' },
    { name: 'AI应用', level: 82, color: '#f97316' },
  ]

  return (
    <div ref={ref} className="w-full space-y-3 p-4">
      {skills.map((skill, i) => (
        <div key={skill.name} className="group">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs text-dark-400 group-hover:text-white transition-colors">{skill.name}</span>
            <span className="text-xs font-mono text-dark-500">{skill.level}%</span>
          </div>
          <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: animated ? `${skill.level}%` : '0%',
                backgroundColor: skill.color,
                transitionDelay: `${i * 150}ms`,
                boxShadow: `0 0 10px ${skill.color}40`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
