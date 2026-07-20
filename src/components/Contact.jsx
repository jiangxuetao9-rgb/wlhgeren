import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { profileData } from '../data/profile'

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [copied, setCopied] = useState('')

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      // Fallback
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(label)
      setTimeout(() => setCopied(''), 2000)
    }
  }

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-300 text-sm mb-4">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
            CONTACT
          </div>
          <h2 className="section-title">
            联系<span className="gradient-text">我</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            开放合作机会，期待与优秀的团队一起创造价值
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="glass-card-hover p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-2xl">
                ✉️
              </div>
              <h3 className="text-white font-semibold mb-1">邮箱</h3>
              <p className="text-dark-400 text-sm mb-3 break-all">{profileData.contact.email}</p>
              <button
                onClick={() => copyToClipboard(profileData.contact.email, 'email')}
                className="px-4 py-2 rounded-full border border-white/10 text-xs font-medium text-dark-300 hover:text-white hover:border-white/20 transition-all duration-300"
              >
                {copied === 'email' ? '✓ 已复制' : '复制邮箱'}
              </button>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass-card-hover p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-2xl">
                📞
              </div>
              <h3 className="text-white font-semibold mb-1">电话</h3>
              <p className="text-dark-400 text-sm mb-3">{profileData.contact.phone}</p>
              <button
                onClick={() => copyToClipboard(profileData.contact.phone, 'phone')}
                className="px-4 py-2 rounded-full border border-white/10 text-xs font-medium text-dark-300 hover:text-white hover:border-white/20 transition-all duration-300"
              >
                {copied === 'phone' ? '✓ 已复制' : '复制电话'}
              </button>
            </motion.div>

            {/* WeChat */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="glass-card-hover p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-2xl">
                💬
              </div>
              <h3 className="text-white font-semibold mb-1">微信</h3>
              <p className="text-dark-400 text-sm mb-3">{profileData.contact.wechat}</p>
              <button
                onClick={() => copyToClipboard(profileData.contact.phone, 'wechat')}
                className="px-4 py-2 rounded-full border border-white/10 text-xs font-medium text-dark-300 hover:text-white hover:border-white/20 transition-all duration-300"
              >
                {copied === 'wechat' ? '✓ 已复制' : '复制手机号添加'}
              </button>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 glass-card p-8 text-center relative overflow-hidden"
          >
            <div className="absolute -right-20 -top-20 w-60 h-60 bg-primary-500/5 rounded-full blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-60 h-60 bg-accent-purple/5 rounded-full blur-3xl" />
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                一起<span className="gradient-text">创造增长</span>
              </h3>
              <p className="text-dark-400 max-w-lg mx-auto mb-6">
                如果您正在寻找一位懂流量、懂内容、懂商业转化的直播运营专家，
                欢迎随时联系我。期待与优秀的团队一起，用内容和数据驱动业务增长。
              </p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary-600 to-accent-purple rounded-full text-sm font-semibold text-white hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:scale-105"
              >
                发送邮件
                <span>→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
