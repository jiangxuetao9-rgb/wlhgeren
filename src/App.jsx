import { useEffect, Component } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ContentGrowth from './components/ContentGrowth'
import DataDashboard from './components/DataDashboard'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Error Boundary to catch rendering errors
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', color: 'red', background: '#111', minHeight: '100vh', fontFamily: 'monospace' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>⚠️ 页面渲染错误</h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '14px', color: '#f88' }}>
            {this.state.error?.message}
          </pre>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: '12px', color: '#888', marginTop: '16px' }}>
            {this.state.error?.stack}
          </pre>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  useEffect(() => {
    console.log('✅ App mounted successfully')
    const hash = window.location.hash
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }, [])

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-dark-950 text-white relative">
        <div className="fixed inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <ContentGrowth />
          <DataDashboard />
          <Skills />
          <Timeline />
          <Contact />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
