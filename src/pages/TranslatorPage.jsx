import { useState, useEffect } from 'react'

const LANGUAGES = [
  { code: 'es', name: 'Spanish' },   { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },    { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },{ code: 'ru', name: 'Russian' },
  { code: 'zh', name: 'Chinese (Simplified)' }, { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },    { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },     { code: 'nl', name: 'Dutch' },
  { code: 'pl', name: 'Polish' },    { code: 'tr', name: 'Turkish' },
  { code: 'sv', name: 'Swedish' },   { code: 'da', name: 'Danish' },
  { code: 'fi', name: 'Finnish' },   { code: 'el', name: 'Greek' },
  { code: 'he', name: 'Hebrew' },    { code: 'id', name: 'Indonesian' },
  { code: 'ms', name: 'Malay' },     { code: 'th', name: 'Thai' },
  { code: 'vi', name: 'Vietnamese' },{ code: 'uk', name: 'Ukrainian' },
  { code: 'bn', name: 'Bengali' },
]

export default function TranslatorPage() {
  const [apiKey, setApiKey]       = useState('')
  const [inputText, setInputText] = useState('')
  const [targetLang, setTargetLang] = useState('es')
  const [result, setResult]       = useState('')
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState('')
  const [copied, setCopied]       = useState(false)

  const translate = async () => {
    if (!inputText.trim()) return
    setLoading(true); setError(''); setResult('')

    try {
      // RapidAPI — Microsoft Translator Text API v3
      const res = await fetch(
        `https://microsoft-translator-text.p.rapidapi.com/translate?api-version=3.0&from=en&to=${targetLang}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': apiKey,
            'X-RapidAPI-Host': 'microsoft-translator-text.p.rapidapi.com',
          },
          body: JSON.stringify([{ Text: inputText }]),
        }
      )
      if (!res.ok) throw new Error(`API error ${res.status}: ${res.statusText}`)
      const data = await res.json()
      setResult(data[0]?.translations[0]?.text ?? 'No result returned')
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const copyResult = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const inputStyle = {
    width: '100%', background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: '10px', padding: '0.75rem 1rem', color: 'var(--text)',
    fontFamily: 'var(--mono)', fontSize: '13px',
  }
  const cardStyle = {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: '16px', padding: '1.25rem', marginBottom: '1rem',
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-1"
        style={{ background:'linear-gradient(135deg,#fff 30%,var(--accent2))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
        Text Translator
      </h1>
      <p className="text-sm mb-6" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
        // RapidAPI · Microsoft Translator v3
      </p>

      {/* API Key */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          RapidAPI Key
        </p>
        <input
          type="password"
          placeholder="Paste your RapidAPI key here…"
          value={apiKey}
          onChange={e => setApiKey(e.target.value)}
          style={inputStyle}
        />
        <p className="text-xs mt-2" style={{ color:'var(--muted)', lineHeight:'1.5' }}>
          Get a free key at <strong style={{ color:'var(--accent2)' }}>rapidapi.com</strong> → search "Microsoft Translator Text"
        </p>
      </div>

      {/* Input text */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          English Input
        </p>
        <textarea
          rows={4}
          placeholder="Type or paste English text here…"
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
        <p className="text-xs mt-1 text-right" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          {inputText.length} chars
        </p>
      </div>

      {/* Language selector */}
      <div style={cardStyle}>
        <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
          Target Language
        </p>
        <select
          value={targetLang}
          onChange={e => setTargetLang(e.target.value)}
          style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
        >
          {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>
      </div>

      {/* Translate button */}
      <button
        onClick={translate}
        disabled={loading || !inputText.trim() || !apiKey}
        className="w-full py-4 rounded-xl font-bold text-sm tracking-wider transition-all duration-200 mb-6"
        style={{
          background: loading || !inputText.trim() || !apiKey ? 'rgba(124,92,255,0.3)' : 'var(--accent)',
          color: '#fff', cursor: loading || !inputText.trim() || !apiKey ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? '⏳ Translating…' : '🌐 Translate'}
      </button>

      {/* Result */}
      {result && (
        <div style={cardStyle}>
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color:'var(--muted)', fontFamily:'var(--mono)' }}>
            Translation — {LANGUAGES.find(l => l.code === targetLang)?.name}
          </p>
          <div className="relative p-4 rounded-xl" style={{ background:'var(--surface2)', border:'1px solid rgba(61,220,132,0.3)' }}>
            <button
              onClick={copyResult}
              className="absolute top-2 right-2 px-3 py-1 rounded text-xs"
              style={{ background:'rgba(124,92,255,0.18)', color:'var(--accent2)', border:'1px solid rgba(124,92,255,0.3)', fontFamily:'var(--mono)', cursor:'pointer' }}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
            <p style={{ fontFamily:'var(--mono)', fontSize:'13px', color:'var(--accent2)', lineHeight:'1.7', paddingRight:'60px' }}>
              {result}
            </p>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl" style={{ background:'rgba(255,92,138,0.08)', border:'1px solid rgba(255,92,138,0.25)' }}>
          <p className="text-xs font-bold mb-1" style={{ color:'var(--error)', fontFamily:'var(--mono)' }}>Error</p>
          <p className="text-sm" style={{ color:'var(--error)' }}>{error}</p>
        </div>
      )}
    </main>
  )
}
