import { useState } from 'react'
import { Plus, ListChecks } from 'lucide-react'
import TodoItem from './TodoItem'

const filters = ['All', 'Active', 'Completed']

export default function TodoList({ todos, onAdd, onToggle, onDelete }) {
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('All')
  const completed = todos.filter(todo => todo.completed).length
  const visible = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed
    if (filter === 'Completed') return todo.completed
    return true
  })

  function handleSubmit(event) {
    event.preventDefault()
    const text = title.trim()
    if (!text) return
    onAdd(text)
    setTitle('')
    setFilter('All')
    event.currentTarget.elements.title.focus()
  }

  return (
    <section className="tasks">
      <div className="heading">
        <h1>My tasks</h1>
        <span aria-live="polite">{completed} of {todos.length} done</span>
      </div>
      <progress aria-label="Tasks completed" max={todos.length || 1} value={completed} />
      <form onSubmit={handleSubmit}>
        <input aria-label="New task" name="title" value={title} maxLength={250}
          onChange={event => setTitle(event.target.value)}
          placeholder="What needs to get done?" />
        <button className="button" disabled={!title.trim()}><Plus size={20} /> Add<span> task</span></button>
      </form>
      <div className="filters" role="group" aria-label="Filter tasks">
        {filters.map(name => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <ul>
          {visible.map(todo => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </ul>
      ) : (
        <div className="empty">
          <ListChecks size={42} />
          <p>{todos.length ? `No ${filter.toLowerCase()} tasks.` : 'Add your first task above.'}</p>
        </div>
      )}
    </section>
  )
}
