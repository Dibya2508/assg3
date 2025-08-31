import { useEffect, useState } from 'react'
import { fluxAdd, fluxRemove, fluxToggle } from './actions'
import { fluxStore, type FluxTask } from './store'

export function FluxDemo() {
  const [items, setItems] = useState<FluxTask[]>(fluxStore.getState())

  useEffect(() => fluxStore.subscribe(() => setItems([...fluxStore.getState()])), [])

  const [text, setText] = useState('')

  function onAdd(e: React.FormEvent) {
    e.preventDefault()
    fluxAdd(text)
    setText('')
  }

  return (
    <section>
      <h2>Flux mini-demo</h2>
      <form className="row" onSubmit={onAdd}>
        <input 
          className="input" 
          value={text} 
          onChange={e => setText(e.target.value)} 
          placeholder="Add via Flux" 
        />
        <button className="btn">Add</button>
      </form>
      {items.length === 0 ? (
        <p className="empty">Flux list empty</p>
      ) : (
        <ul className="list compact">
          {items.map(t => (
            <li key={t.id} className={t.done ? 'done' : ''}>
              <label>
                <input type="checkbox" checked={t.done} onChange={() => fluxToggle(t.id)} />
                {t.text}
              </label>
              <button className="link" onClick={() => fluxRemove(t.id)}>
                remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
