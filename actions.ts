import { dispatcher } from './dispatcher'

export const fluxAdd = (text: string) => dispatcher.dispatch({ type: 'flux/add', payload: text })
export const fluxToggle = (id: string) => dispatcher.dispatch({ type: 'flux/toggle', payload: id })
export const fluxRemove = (id: string) => dispatcher.dispatch({ type: 'flux/remove', payload: id })
