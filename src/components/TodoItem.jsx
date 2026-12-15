function TodoItem({ todo, onToggle, onHapus }) {
  return (
    <li className={todo.selesai ? 'todo-item selesai' : 'todo-item'}>
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.selesai}
          onChange={() => onToggle(todo.id)}
        />
        <span
          className="todo-teks"
          style={{ textDecoration: todo.selesai ? 'line-through' : 'none' }}
        >
          {todo.teks}
        </span>
      </label>
      <button
        type="button"
        className="btn-hapus"
        onClick={() => onHapus(todo.id)}
        aria-label={`Hapus tugas ${todo.teks}`}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;