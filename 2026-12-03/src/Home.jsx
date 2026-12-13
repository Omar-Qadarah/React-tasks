import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Home({ remaining, total }) {
  return (
    <section className="hero">
      <div>
        <h1>One task<br />at a <em>time.</em></h1>
        <p>{total === 0
          ? 'Write down your tasks, check them off, and see what’s left for today.'
          : remaining === 0
            ? 'All caught up! You’ve finished everything on your list.'
            : `You have ${remaining} ${remaining === 1 ? 'task' : 'tasks'} left on your list.`}
        </p>
        <Link className="button" to="/todos">Open my tasks <ArrowRight size={22} /></Link>
      </div>
      <img src="./notebook.svg" alt="" />
    </section>
  )
}
