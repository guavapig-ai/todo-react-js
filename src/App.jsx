import { useState } from 'react'
import TodoItem from './TodoItem'
import './App.css'

const initialTodos = [
  { id: 1, title: 'todo 1', description: '', completed: false },
  { id: 2, title: 'todo 2', description: '', completed: false },
]

function App() {
  const [todos, setTodos] = useState(initialTodos)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleAdd = () => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), title: trimmed, description: description.trim(), completed: false }])
    setTitle('')
    setDescription('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  const handleToggle = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <main className="app">
      <h1 className="title">todo list</h1>

      <section className="input-area">
        <div className="field-row">
          <input
            className="input-title"
            type="text"
            placeholder="new todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-add" onClick={handleAdd}>add</button>
        </div>
        <textarea
          className="input-description"
          placeholder="description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </section>

      <section className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </section>
    </main>
  )
}

export default App
