import { useDispatch } from 'react-redux'
import { addTask } from '../redux/tasksSlice'
import { useState, type FormEvent } from 'react'

export function TaskInput() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  function submit(e: FormEvent) {
    e.preventDefault()
    dispatch(addTask(text))
    setText('')
  }

  return (
    <form className="row" onSubmit={submit}>
      <input
        className="input"
        placeholder="Add a task"
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  )
}
