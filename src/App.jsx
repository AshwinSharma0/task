import { Routes, Route, Link, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import TranslatorPage from './pages/TranslatorPage'
import GeneratorPage from './pages/GeneratorPage'
import RoutingPage from './pages/RoutingPage'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/translator', label: 'Translator' },
  { to: '/generator', label: 'Generator' },
  { to: '/routing', label: 'Routing' },
]

function Navbar() {
  const location = useLocation()
  return (
    <nav className="sticky top-0 z-50 flex items-center px-8 border-b"
      style={{ background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(12px)', borderColor: 'var(--border)' }}>
      <span className="text-xs font-bold tracking-widest uppercase mr-8 py-4"
        style={{ color: 'var(--accent2)', fontFamily: 'var(--mono)' }}>
        Slab 1
      </span>
      {NAV_LINKS.map(({ to, label }) => (
        <Link
          key={to}
          to={to}
          className="px-4 py-4 text-sm font-semibold tracking-wider border-b-2 transition-all duration-200"
          style={{
            color: location.pathname === to ? 'var(--accent2)' : 'var(--muted)',
            borderBottomColor: location.pathname === to ? 'var(--accent)' : 'transparent',
          }}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <Navbar />
      <Routes>
        <Route path="/"           element={<HomePage />} />
        <Route path="/translator" element={<TranslatorPage />} />
        <Route path="/generator"  element={<GeneratorPage />} />
        <Route path="/routing"    element={<RoutingPage />} />
      </Routes>
    </div>
  )
}
