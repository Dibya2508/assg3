import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { removeTask, toggleTask } from '../redux/tasksSlice'
import type { Task } from '../redux/tasksSlice'

export function TaskList() {
  const tasks = useSelector((s: RootState) => s.tasks.items)
  const dispatch = useDispatch()

  if (tasks.length === 0) return <p className="empty">No tasks yet. Add one above.</p>

  return (
    <ul className="list">
      {tasks.map((t: Task) => (
        <li key={t.id} className={t.done ? 'done' : ''}>
          <label>
            <input type="checkbox" checked={t.done} onChange={() => dispatch(toggleTask(t.id))} />
            {t.text}
          </label>
          <button className="link" onClick={() => dispatch(removeTask(t.id))}>
            remove
          </button>
        </li>
      ))}
    </ul>
  )
}
