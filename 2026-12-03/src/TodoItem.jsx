import { Check, Trash2 } from 'lucide-react'

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
        <Check className="tick" size={18} strokeWidth={3} />
        <span>{todo.title}</span>
      </label>
      <button className="delete" aria-label={`Delete ${todo.title}`} onClick={() => onDelete(todo.id)}>
        <Trash2 size={19} />
      </button>
    </li>
  )
}
