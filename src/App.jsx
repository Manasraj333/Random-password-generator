import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(18)
  const [numberAllowed, setNumberAllowed] = useState(true)
  const [charAllowed, setCharAllowed] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) str += '0123456789'
    if (charAllowed) str += '!@#$%^&*-_+=[]{}~`'

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(async () => {
    if (!password) return

    try {
      await navigator.clipboard.writeText(password)
      passwordRef.current?.focus()
      passwordRef.current?.select()
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }, [password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8 text-stone-100">
      <section className="w-full max-w-2xl rounded-3xl border border-stone-700/70 bg-stone-950/90 p-6 shadow-2xl shadow-amber-900/20 backdrop-blur-xl md:p-8">
        <div className="mb-6 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.35em] text-amber-200">Secure & natural</p>
          <h1 className="text-3xl font-semibold text-stone-50 md:text-4xl">Password Generator</h1>
          <p className="mt-3 text-sm text-stone-300 md:text-base">Generate a strong password, then click the result to copy it instantly.</p>
        </div>

        <div className="rounded-2xl border border-amber-300/15 bg-stone-900/90 p-4 shadow-inner shadow-amber-950/20">
          <label className="mb-2 block text-xs uppercase tracking-[0.25em] text-stone-300">Generated password</label>
          <div className="flex items-center gap-3 rounded-2xl border border-stone-700/70 bg-stone-800/90 p-3 shadow-lg shadow-black/20">
            <input
              type="text"
              value={password}
              placeholder="Click Generate or tap here to copy"
              readOnly
              ref={passwordRef}
              onClick={copyPasswordToClipboard}
              className="w-full cursor-pointer bg-transparent text-lg text-amber-50 outline-none placeholder:text-stone-400"
            />
            <button
              type="button"
              onClick={copyPasswordToClipboard}
              className="rounded-xl bg-linear-to-r from-amber-300 to-rose-400 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-400/20"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <p className="mt-2 text-xs text-stone-400">Tip: click the password field itself to copy it.</p>
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-stone-700/70 bg-stone-900/80 p-4 text-sm text-stone-200 md:grid-cols-[1fr_auto_auto] md:items-center">
          <div className="space-y-1">
            <label htmlFor="lengthRange" className="block text-xs uppercase tracking-[0.25em] text-stone-300">Length</label>
            <div className="flex items-center gap-3">
              <input
                id="lengthRange"
                type="range"
                min="6"
                max="100"
                className="h-2 w-full cursor-pointer accent-amber-300"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
              />
              <span className="rounded-full bg-amber-300/10 px-3 py-1 text-amber-100">{length} chars</span>
            </div>
          </div>

          <label className="flex items-center gap-2 rounded-xl border border-stone-700/70 bg-stone-800/90 px-3 py-2 text-stone-100">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
              className="h-4 w-4 rounded border-stone-600 bg-stone-900 text-amber-300 focus:ring-amber-300"
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 rounded-xl border border-stone-700/70 bg-stone-800/90 px-3 py-2 text-stone-100">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
              className="h-4 w-4 rounded border-stone-600 bg-stone-900 text-amber-300 focus:ring-amber-300"
            />
            Symbols
          </label>
        </div>
      </section>
    </main>
  )
}

export default App