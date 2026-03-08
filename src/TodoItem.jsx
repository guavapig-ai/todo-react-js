function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <div className="todo-main">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-title">{todo.title}</span>
        <button className="todo-delete" onClick={() => onDelete(todo.id)}>
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
