import { useMemo, useState } from 'react'
import cards from './data/cards.json'
import Card from './Card.jsx'
import './App.css'

const ALL = 'All'

function App() {
  const [typeFilter, setTypeFilter] = useState(ALL)
  const [tagFilter, setTagFilter] = useState(ALL)

  const types = useMemo(() => {
    const set = new Set(cards.map((c) => c.type).filter(Boolean))
    return [ALL, ...Array.from(set)]
  }, [])

  const tags = useMemo(() => {
    const set = new Set(cards.flatMap((c) => c.tags || []))
    return [ALL, ...Array.from(set).sort()]
  }, [])

  const typeCounts = useMemo(() => {
    const counts = { [ALL]: cards.length }
    for (const c of cards) counts[c.type] = (counts[c.type] || 0) + 1
    return counts
  }, [])

  const tagCounts = useMemo(() => {
    const counts = { [ALL]: cards.length }
    for (const c of cards) {
      for (const t of c.tags || []) counts[t] = (counts[t] || 0) + 1
    }
    return counts
  }, [])

  const shown = cards.filter((c) => {
    const typeOk = typeFilter === ALL || c.type === typeFilter
    const tagOk = tagFilter === ALL || (c.tags || []).includes(tagFilter)
    return typeOk && tagOk
  })

  return (
    <div className="page">
      <header className="toolbar">
        <div className="filter-row">
          <span className="filter-label">Type</span>
          {types.map((t) => (
            <button
              key={t}
              className={`chip ${typeFilter === t ? 'chip-active' : ''}`}
              onClick={() => setTypeFilter(t)}
            >
              {t} <span className="chip-count">{typeCounts[t] || 0}</span>
            </button>
          ))}
        </div>
        <div className="filter-row">
          <span className="filter-label">Tag</span>
          {tags.map((t) => (
            <button
              key={t}
              className={`chip ${tagFilter === t ? 'chip-active' : ''}`}
              onClick={() => setTagFilter(t)}
            >
              {t} <span className="chip-count">{tagCounts[t] || 0}</span>
            </button>
          ))}
        </div>
        <div className="summary">
          {shown.length} shown of {cards.length}
        </div>
      </header>

      {cards.length === 0 ? (
        <p className="empty">
          No cards yet. The library fills up as good moments get kept after
          each video — nothing to show until then.
        </p>
      ) : (
        <div className="grid">
          {shown.map((card) => (
            <Card key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  )
}

export default App
