export type Task = { id: string; text: string; done: boolean }

export type TasksState = {
  items: Task[]
}

const initialState: TasksState = { items: [] }

// Simple Redux without RTK - readable for fresh grads
export const ADD = 'tasks/add'
export const TOGGLE = 'tasks/toggle'
export const REMOVE = 'tasks/remove'

const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto 
  ? crypto.randomUUID() 
  : `${Date.now()}-${Math.random().toString(16).slice(2)}`)

export const addTask = (text: string) => ({ 
  type: ADD as typeof ADD, 
  payload: { id: newId(), text } 
})

export const toggleTask = (id: string) => ({ 
  type: TOGGLE as typeof TOGGLE, 
  payload: id 
})

export const removeTask = (id: string) => ({ 
  type: REMOVE as typeof REMOVE, 
  payload: id 
})

export type Action =
  | ReturnType<typeof addTask>
  | ReturnType<typeof toggleTask>
  | ReturnType<typeof removeTask>

export function tasksReducer(state: TasksState = initialState, action: Action): TasksState {
  switch (action.type) {
    case ADD: {
      const text = action.payload.text.trim()
      if (!text) return state
      return { items: [...state.items, { id: action.payload.id, text, done: false }] }
    }
    case TOGGLE: {
      return {
        items: state.items.map(t => (t.id === action.payload ? { ...t, done: !t.done } : t)),
      }
    }
    case REMOVE: {
      return { items: state.items.filter(t => t.id !== action.payload) }
    }
    default:
      return state
  }
}
