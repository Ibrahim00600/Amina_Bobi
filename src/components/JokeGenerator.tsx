/* JokeGenerator component (moved) */
import React, { useState } from 'react'

type JokeApiResponse =
  | {
      error: boolean
      category: string
      type: 'single'
      joke: string
      flags: Record<string, boolean>
      id: number
      safe: boolean
      lang: string
    }
  | {
      error: boolean
      category: string
      type: 'twopart'
      setup: string
      delivery: string
      flags: Record<string, boolean>
      id: number
      safe: boolean
      lang: string
    }

const CATEGORIES = ['Any', 'Programming', 'Misc', 'Dark', 'Pun', 'Spooky', 'Christmas']

export default function JokeGenerator() {
  const [category, setCategory] = useState<string>('Any')
  const [safeMode, setSafeMode] = useState<boolean>(true)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [joke, setJoke] = useState<string | null>(null)

  async function fetchJoke() {
    setLoading(true)
    setError(null)
    setJoke(null)

    try {
      const cat = encodeURIComponent(category)
      const blacklist = safeMode ? '&blacklistFlags=nsfw,sexist,explicit' : ''
      const url = `https://v2.jokeapi.dev/joke/${cat}?format=json${blacklist}`

      const res = await fetch(url)
      if (!res.ok) throw new Error(`Network response was not ok: ${res.status}`)
      const data = (await res.json()) as JokeApiResponse

      if ((data as any).error) {
        setError('API returned an error')
      } else {
        if ((data as any).type === 'single') {
          setJoke((data as any).joke)
        } else {
          setJoke(`${(data as any).setup}\n\n${(data as any).delivery}`)
        }
      }
    } catch (e: any) {
      setError(e.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div role="region" aria-live="polite">
      <div className="controls flex gap-3 flex-wrap">
        <label className="flex flex-col text-sm text-gray-600">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 p-2 border rounded">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" checked={safeMode} onChange={(e) => setSafeMode(e.target.checked)} /> Safe mode
        </label>

        <div className="flex items-center gap-2">
          <button onClick={fetchJoke} disabled={loading} className="bg-primary text-white px-3 py-2 rounded">
            {loading ? 'Loading...' : 'Get Joke'}
          </button>

          <button onClick={() => { setJoke(null); setError(null); }} className="px-3 py-2 border rounded">
            Clear
          </button>
        </div>
      </div>

      <div className="mt-4">
        {error && <div className="text-red-600">Error: {error}</div>}
        {joke ? (
          <pre className="whitespace-pre-wrap text-lg">{joke}</pre>
        ) : (
          <div className="text-gray-600">Click "Get Joke" to fetch a new joke.</div>
        )}
      </div>
    </div>
  )
}
