// Simple Flux dispatcher - broadcasts actions to stores
export type Payload = { type: string; payload?: any }

type Callback = (action: Payload) => void

class Dispatcher {
  private callbacks: Callback[] = []
  
  register(cb: Callback) {
    this.callbacks.push(cb)
  }
  
  dispatch(action: Payload) {
    this.callbacks.forEach(cb => cb(action))
  }
}

export const dispatcher = new Dispatcher()
