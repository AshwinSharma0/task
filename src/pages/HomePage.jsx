import { useNavigate } from 'react-router-dom'

const CARDS = [
  { icon: '🌐', title: 'Text Translator', desc: 'Translate English to 25+ languages using RapidAPI', path: '/translator' },
  { icon: '🔀', title: 'String Generator', desc: 'Random strings with useState, useCallback & useEffect', path: '/generator' },
  { icon: '🗺️', title: 'About Routing', desc: 'Understand client-side routing with react-router-dom', path: '/routing' },
]

export default function HomePage() {
  const navigate = useNavigate()
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2"
        style={{ background: 'linear-gradient(135deg,#fff 30%,var(--accent2))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
        Slab 1 — React Tasks
      </h1>
      <p className="text-sm mb-8" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
        // Three beginner projects in one app
      </p>

      <div className="p-4 rounded-xl mb-8 text-sm" style={{ background:'rgba(124,92,255,0.08)', border:'1px solid rgba(124,92,255,0.2)', color:'var(--muted)', lineHeight:'1.6' }}>
        <strong style={{ color:'var(--accent2)' }}>Client-side routing</strong> is active — navigating between pages
        updates the URL via react-router-dom's <code>BrowserRouter</code> without any page reload.
        Each tab maps to a <code>&lt;Route&gt;</code> component in <code>App.jsx</code>.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CARDS.map(c => (
          <div key={c.path}
            className="p-6 rounded-2xl cursor-pointer transition-all duration-200 hover:-translate-y-1"
            style={{ background:'var(--surface)', border:'1px solid var(--border)' }}
            onClick={() => navigate(c.path)}
          >
            <div className="text-3xl mb-3">{c.icon}</div>
            <h3 className="text-base font-bold mb-1">{c.title}</h3>
            <p className="text-xs" style={{ color:'var(--muted)', lineHeight:'1.5' }}>{c.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
