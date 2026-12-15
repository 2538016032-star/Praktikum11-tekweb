import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

const FILTERS = [
  { key: 'semua', label: 'Semua' },
  { key: 'aktif', label: 'Aktif' },
  { key: 'selesai', label: 'Selesai' },
];

function App() {
  // State utama disimpan di sini (lifting state up)
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('semua');

  const tambahTodo = (teks) => {
    setTodos((prev) => [...prev, { id: Date.now(), teks, selesai: false }]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t))
    );
  };

  const hapusTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const total = todos.length;
  const jumlahSelesai = todos.filter((t) => t.selesai).length;

  // Bonus: filter Semua / Aktif / Selesai
  const todosTampil = todos.filter((t) => {
    if (filter === 'aktif') return !t.selesai;
    if (filter === 'selesai') return t.selesai;
    return true;
  });

  return (
    <main className="app">
      <header className="app-header">
        <h1>Daftar Tugas</h1>
        <p className="identitas">
          Aurelia Naura Rahman &middot; 2538016032 &middot; Sistem Informasi
        </p>
      </header>

      <TodoForm onTambah={tambahTodo} />

      <div className="filter" role="group" aria-label="Filter tugas">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={filter === f.key ? 'filter-btn aktif' : 'filter-btn'}
            onClick={() => setFilter(f.key)}
            aria-pressed={filter === f.key}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TodoList todos={todosTampil} onToggle={toggleTodo} onHapus={hapusTodo} />

      <footer className="ringkasan">
        <span>Total: <strong>{total}</strong> tugas</span>
        <span>Selesai: <strong>{jumlahSelesai}</strong> tugas</span>
      </footer>
    </main>
  );
}

export default App;