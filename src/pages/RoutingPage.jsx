export default function RoutingPage() {
  const cardStyle = {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '16px', padding: '1.25rem', marginBottom: '1rem',
  }
  const preStyle = {
    fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--accent2)',
    lineHeight: '1.75', overflowX: 'auto', padding: '1rem',
    background: 'var(--surface2)', borderRadius: '10px', border: '1px solid var(--border)',
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-1"
        style={{ background:'linear-gradient(135deg,#fff 30%,var(--accent2))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
        Client-side Routing
      </h1>
      <p className="text-sm mb-6" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
        // react-router-dom v6
      </p>

      <div className="p-4 rounded-xl mb-6 text-sm" style={{ background:'rgba(124,92,255,0.08)', border:'1px solid rgba(124,92,255,0.2)', color:'var(--muted)', lineHeight:'1.6' }}>
        <strong style={{ color:'var(--accent2)' }}>This app uses react-router-dom v6</strong> with <code>BrowserRouter</code>.
        Clicking navbar tabs updates the URL path (<code>/translator</code>, <code>/generator</code>) via the HTML5 History API — no page reload, no server round-trip.
      </div>

      {/* Install */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Installation</p>
        <pre style={preStyle}>{`npm install react-router-dom`}</pre>
      </div>

      {/* main.jsx */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>main.jsx — wrap app in BrowserRouter</p>
        <pre style={preStyle}>{`import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)`}</pre>
      </div>

      {/* App.jsx */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>App.jsx — define routes</p>
        <pre style={preStyle}>{`import { Routes, Route, Link, useLocation } from 'react-router-dom'
import HomePage       from './pages/HomePage'
import TranslatorPage from './pages/TranslatorPage'
import GeneratorPage  from './pages/GeneratorPage'

export default function App() {
  return (
    <>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link>
        <Link to="/translator">Translator</Link>
        <Link to="/generator">Generator</Link>
      </nav>

      {/* Route outlet — only the matching route renders */}
      <Routes>
        <Route path="/"           element={<HomePage />} />
        <Route path="/translator" element={<TranslatorPage />} />
        <Route path="/generator"  element={<GeneratorPage />} />
      </Routes>
    </>
  )
}`}</pre>
      </div>

      {/* Key concepts */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Key API Reference</p>
        <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
          {[
            ['BrowserRouter', 'Wraps your entire app. Provides router context. Uses HTML5 pushState — clean URLs like /about.'],
            ['<Routes>', 'Container that renders only the first <Route> that matches the current URL.'],
            ['<Route path="/x" element={<C/>}>', 'Maps a URL path to a component. Use path="*" for 404 catch-all.'],
            ['<Link to="/path">', 'Renders an <a> that navigates without page reload. Replaces regular <a href>.'],
            ['useNavigate()', 'Hook → navigate("/path") for programmatic navigation (e.g., after form submit).'],
            ['useParams()', 'Hook → reads dynamic segments like /user/:id → { id: "42" }.'],
            ['useLocation()', 'Hook → reads current { pathname, search, hash, state } object.'],
            ['useSearchParams()', 'Hook → reads and sets URL query params like ?tab=info.'],
          ].map(([k, v]) => (
            <div key={k} className="p-3 rounded-xl" style={{ background:'var(--surface2)', border:'1px solid var(--border)' }}>
              <code className="text-xs block mb-1" style={{ color:'var(--accent2)', fontFamily:'var(--mono)' }}>{k}</code>
              <span className="text-xs" style={{ color:'var(--muted)' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Programmatic navigation example */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Programmatic Navigation (useNavigate)</p>
        <pre style={preStyle}>{`import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()

  const handleLogin = async () => {
    await login()           // some async action
    navigate('/dashboard')  // redirect after success
  }

  return <button onClick={handleLogin}>Log in</button>
}`}</pre>
      </div>

      {/* Dynamic routes */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Dynamic Routes (useParams)</p>
        <pre style={preStyle}>{`// App.jsx
<Route path="/user/:userId" element={<UserProfile />} />

// UserProfile.jsx
import { useParams } from 'react-router-dom'

export default function UserProfile() {
  const { userId } = useParams()  // e.g. /user/42 → { userId: "42" }
  return <h1>Profile #{userId}</h1>
}`}</pre>
      </div>

      <div className="p-4 rounded-xl" style={{ background:'rgba(61,220,132,0.06)', border:'1px solid rgba(61,220,132,0.2)', fontSize:'13px', color:'var(--muted)', lineHeight:'1.6' }}>
        <strong style={{ color:'var(--success)' }}>Project structure tip:</strong> Keep pages in <code>src/pages/</code> and reusable UI in <code>src/components/</code>. Each route maps to one page component. Shared layout (navbar, footer) lives in <code>App.jsx</code> outside the <code>&lt;Routes&gt;</code> so it persists across all routes.
      </div>
    </main>
  )
}
