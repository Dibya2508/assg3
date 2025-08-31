import { dispatcher, type Payload } from './dispatcher'

export type FluxTask = { id: string; text: string; done: boolean }

type Listener = () => void

class FluxStore {
  private tasks: FluxTask[] = []
  private listeners: Listener[] = []

  constructor() {
    dispatcher.register((action: Payload) => {
      switch (action.type) {
        case 'flux/add': {
          const text = String(action.payload || '').trim()
          const id = (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`
          if (text) this.tasks.push({ id, text, done: false })
          this.emit()
          break
        }
        case 'flux/toggle': {
          this.tasks = this.tasks.map(t => (t.id === action.payload ? { ...t, done: !t.done } : t))
          this.emit()
          break
        }
        case 'flux/remove': {
          this.tasks = this.tasks.filter(t => t.id !== action.payload)
          this.emit()
          break
        }
      }
    })
  }

  getState() {
    return this.tasks
  }

  subscribe(fn: Listener) {
    this.listeners.push(fn)
    return () => (this.listeners = this.listeners.filter(l => l !== fn))
  }

  private emit() {
    this.listeners.forEach(l => l())
  }
}

export const fluxStore = new FluxStore()
