export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-white font-bold text-xs">
              WLH
            </div>
            <div>
              <p className="text-sm text-dark-400">
                © {currentYear} 王丽华. All rights reserved.
              </p>
              <p className="text-xs text-dark-600 mt-0.5">
                用内容驱动增长，用数据创造商业价值
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="#home" className="text-xs text-dark-500 hover:text-dark-300 transition-colors">首页</a>
            <a href="#projects" className="text-xs text-dark-500 hover:text-dark-300 transition-colors">项目</a>
            <a href="#contact" className="text-xs text-dark-500 hover:text-dark-300 transition-colors">联系</a>
          </div>

          {/* Tech Stack */}
          <div className="flex items-center gap-3 text-xs text-dark-600">
            <span>Built with</span>
            <span className="text-dark-500">React</span>
            <span>+</span>
            <span className="text-dark-500">Tailwind CSS</span>
            <span>+</span>
            <span className="text-dark-500">Recharts</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
