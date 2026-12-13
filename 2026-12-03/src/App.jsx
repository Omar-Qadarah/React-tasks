import { useState, useEffect } from 'react'
import { Link, NavLink, Routes, Route, Navigate } from 'react-router-dom'
import { Check, ListTodo } from 'lucide-react'
import Home from './Home'
import TodoList from './TodoList'

const storageKey = 'daylist.todos.v1'

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(saved) && saved.every(todo =>
      typeof todo?.id === 'string' && typeof todo.title === 'string' &&
      typeof todo.completed === 'boolean'
    )) return saved
  } catch {
    // Storage can be disabled in private browsing.
  }
  return []
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(todos))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [todos])

  function addTodo(title) {
    const task = { id: crypto.randomUUID(), title, completed: false }
    setTodos(previous => [task, ...previous])
  }

  function toggleTodo(id) {
    setTodos(previous => previous.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  function deleteTodo(id) {
    setTodos(previous => previous.filter(todo => todo.id !== id))
  }

  const remaining = todos.filter(todo => !todo.completed).length

  return (
    <>
      <header>
        <Link className="brand" to="/">
          <span className="logo"><Check strokeWidth={3.5} /></span>Daylist
        </Link>
        <nav aria-label="Main">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/todos"><ListTodo size={19} /> My tasks</NavLink>
        </nav>
      </header>
      {storageError && <p role="alert">Browser storage is unavailable. Changes will only last until you refresh.</p>}
      <main>
        <Routes>
          <Route path="/" element={<Home remaining={remaining} total={todos.length} />} />
          <Route path="/todos" element={
            <TodoList todos={todos} onAdd={addTodo} onToggle={toggleTodo} onDelete={deleteTodo} />
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
