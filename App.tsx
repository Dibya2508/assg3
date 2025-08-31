import { TaskInput } from './TaskInput'
import { TaskList } from './TaskList'
import { FluxDemo } from '../flux/FluxDemo'

export default function App() {
  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p className="subtitle">One-way data flow (Flux) + Redux demo</p>
      <TaskInput />
      <TaskList />
      <hr />
      <FluxDemo />
    </div>
  )
}
