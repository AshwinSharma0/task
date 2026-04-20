import { useState, useCallback, useEffect } from 'react'

// Character sets used to build the random string
const CHARSETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers:   '0123456789',
  symbols:   '!@#$%^&*()-_=+[]{}|;:,.<>?',
}

export default function GeneratorPage() {
  // ──────────────────────────────────────
  // useState — all reactive state
  // ──────────────────────────────────────
  const [length, setLength]             = useState(16)
  const [options, setOptions]           = useState({ uppercase: true, lowercase: true, numbers: true, symbols: false })
  const [result, setResult]             = useState('')
  const [history, setHistory]           = useState([])
  const [copied, setCopied]             = useState(false)
  const [strength, setStrength]         = useState('')
  const [autoGenerate, setAutoGenerate] = useState(false)

  // ──────────────────────────────────────
  // useCallback — memoised generate fn
  // Only recreated when `length` or `options` change.
  // This makes it safe to use as a useEffect dependency.
  // ──────────────────────────────────────
  const generate = useCallback(() => {
    const charset = Object.entries(options)
      .filter(([, enabled]) => enabled)
      .map(([key]) => CHARSETS[key])
      .join('')

    if (!charset) { setResult(''); return }

    // Use crypto.getRandomValues for cryptographically secure randomness
    const arr = new Uint32Array(length)
    crypto.getRandomValues(arr)
    const str = Array.from(arr, n => charset[n % charset.length]).join('')

    setResult(str)
    setHistory(prev => [str, ...prev].slice(0, 8))
  }, [length, options])

  // ──────────────────────────────────────
  // useEffect #1 — generate once on mount
  // ──────────────────────────────────────
  useEffect(() => {
    generate()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ──────────────────────────────────────
  // useEffect #2 — compute strength whenever result changes
  // ──────────────────────────────────────
  useEffect(() => {
    if (!result) { setStrength(''); return }
    let score = 0
    if (/[A-Z]/.test(result)) score++
    if (/[a-z]/.test(result)) score++
    if (/[0-9]/.test(result)) score++
    if (/[^A-Za-z0-9]/.test(result)) score++
    if (result.length >= 16) score++
    if (result.length >= 32) score++
    setStrength(score <= 2 ? 'Weak' : score <= 4 ? 'Medium' : 'Strong')
  }, [result])

  // ──────────────────────────────────────
  // useEffect #3 — auto-regenerate when settings change (if toggled)
  // ──────────────────────────────────────
  useEffect(() => {
    if (autoGenerate) generate()
  }, [length, options, autoGenerate, generate])

  // ──────────────────────────────────────
  // Helpers
  // ──────────────────────────────────────
  const toggleOption = key => setOptions(prev => ({ ...prev, [key]: !prev[key] }))

  const copyResult = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const strengthColor = { Weak: 'var(--error)', Medium: '#f5a623', Strong: 'var(--success)' }

  const cardStyle = {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '16px', padding: '1.25rem', marginBottom: '1rem',
  }
  const inputStyle = {
    background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--text)',
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-1"
        style={{ background:'linear-gradient(135deg,#fff 30%,var(--accent2))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
        String Generator
      </h1>
      <p className="text-sm mb-2" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
        // useState + useCallback + useEffect
      </p>

      {/* Hook badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['useState ×7', 'useCallback ×1', 'useEffect ×3'].map(b => (
          <span key={b} className="text-xs px-3 py-1 rounded-full font-bold"
            style={{ fontFamily:'var(--mono)', background:'rgba(124,92,255,0.18)', color:'var(--accent2)', border:'1px solid rgba(124,92,255,0.3)' }}>
            {b}
          </span>
        ))}
      </div>

      {/* Length slider */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          Length — <span style={{ color:'var(--accent2)' }}>{length}</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="text-xs" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>4</span>
          <input
            type="range" min="4" max="64" step="1" value={length}
            onChange={e => setLength(Number(e.target.value))}
            className="flex-1" style={{ accentColor:'var(--accent)' }}
          />
          <span className="text-xs" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>64</span>
          <span className="font-bold text-sm" style={{ color:'var(--accent2)', fontFamily:'var(--mono)', minWidth:'28px', textAlign:'right' }}>{length}</span>
        </div>
      </div>

      {/* Character set options */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          Character Sets
        </p>
        <div className="grid grid-cols-2 gap-2">
          {Object.keys(CHARSETS).map(key => (
            <div
              key={key}
              className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200"
              style={{ background:'var(--surface2)', border:`1px solid ${options[key] ? 'var(--accent)' : 'var(--border)'}` }}
              onClick={() => toggleOption(key)}
            >
              <input type="checkbox" checked={options[key]} onChange={() => {}} style={{ accentColor:'var(--accent)', width:'16px', height:'16px', cursor:'pointer' }} />
              <label className="text-sm capitalize cursor-pointer">{key}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Auto-regenerate toggle */}
      <div style={cardStyle}>
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setAutoGenerate(a => !a)}
        >
          <input type="checkbox" checked={autoGenerate} onChange={() => {}} style={{ accentColor:'var(--accent)', width:'16px', height:'16px', cursor:'pointer' }} />
          <div>
            <p className="text-sm">Auto-regenerate on settings change</p>
            <p className="text-xs mt-0.5" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
              Powered by useEffect #3 watching [length, options]
            </p>
          </div>
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={generate}
        className="w-full py-4 rounded-xl font-bold text-sm tracking-wider mb-6 transition-all duration-200 hover:-translate-y-0.5"
        style={{ background:'var(--accent)', color:'#fff', cursor:'pointer' }}
      >
        🎲 Generate String
      </button>

      {/* Result */}
      {result && (
        <div style={cardStyle}>
          <div className="flex justify-between items-center mb-3">
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Generated String</p>
            {strength && <span className="text-xs font-bold" style={{ fontFamily:'var(--mono)', color:strengthColor[strength] }}>{strength}</span>}
          </div>
          <div className="relative p-4 rounded-xl break-all" style={{ background:'var(--surface2)', border:'1px solid rgba(61,220,132,0.3)', fontFamily:'var(--mono)', fontSize:'13px', color:'var(--accent2)' }}>
            <button
              onClick={copyResult}
              className="absolute top-2 right-2 px-3 py-1 rounded text-xs"
              style={{ background:'rgba(124,92,255,0.18)', color:'var(--accent2)', border:'1px solid rgba(124,92,255,0.3)', cursor:'pointer', fontFamily:'var(--mono)' }}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
            <span style={{ paddingRight:'60px', display:'block' }}>{result}</span>
          </div>
          <p className="text-xs mt-2" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
            {result.length} chars
            {/[A-Z]/.test(result) ? ' · A-Z' : ''}
            {/[a-z]/.test(result) ? ' · a-z' : ''}
            {/[0-9]/.test(result) ? ' · 0-9' : ''}
            {/[^A-Za-z0-9]/.test(result) ? ' · symbols' : ''}
          </p>
        </div>
      )}

      {/* History */}
      {history.length > 1 && (
        <div style={cardStyle}>
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>History (last 8)</p>
          <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
            {history.slice(1).map((s, i) => (
              <div key={i} className="flex items-center justify-between gap-3 p-2 rounded-lg" style={{ background:'var(--surface2)', border:'1px solid var(--border)' }}>
                <code className="text-xs break-all flex-1" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>{s}</code>
                <button
                  className="text-xs px-2 py-1 rounded shrink-0"
                  style={{ background:'rgba(124,92,255,0.12)', color:'var(--accent2)', border:'1px solid rgba(124,92,255,0.2)', cursor:'pointer', fontFamily:'var(--mono)' }}
                  onClick={() => navigator.clipboard.writeText(s)}
                >Copy</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hook explanations */}
      <hr style={{ border:'none', borderTop:'1px solid var(--border)', margin:'1.5rem 0' }} />
      <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>Hook Usage Explained</p>
      {[
        ['useState', 'Manages length, options, result, history, copied, strength, and autoGenerate. Seven independent reactive state slices.'],
        ['useCallback', 'The generate() function is memoized with [length, options] as dependencies — it only recreates when those change, safe to pass to useEffect without causing infinite loops.'],
        ['useEffect ×1 — on mount', 'Runs once on component mount (empty deps []) to generate an initial string so the page isn\'t empty.'],
        ['useEffect ×2 — strength', 'Watches [result] and recomputes password strength score every time the string changes.'],
        ['useEffect ×3 — auto', 'Watches [length, options, autoGenerate, generate] — when auto-regenerate is enabled, regenerates instantly whenever settings change.'],
      ].map(([k, v]) => (
        <div key={k} className="p-4 rounded-xl mb-2" style={{ background:'rgba(124,92,255,0.06)', border:'1px solid rgba(124,92,255,0.15)' }}>
          <p className="text-xs font-bold mb-1" style={{ color:'var(--accent2)', fontFamily:'var(--mono)' }}>{k}</p>
          <p className="text-xs" style={{ color:'var(--muted)', lineHeight:'1.6' }}>{v}</p>
        </div>
      ))}
    </main>
  )
}
