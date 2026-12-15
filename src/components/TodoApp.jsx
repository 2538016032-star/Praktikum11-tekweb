import { useState } from 'react';

function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!teks.trim()) return;
    onTambah(teks.trim());
    setTeks('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        placeholder='Tugas baru...'
      />
      <button type='submit'>Tambah</button>
    </form>
  );
}

function TodoItem({ tugas, onToggle, onHapus }) {
  return (
    <li>
      <span
        onClick={() => onToggle(tugas.id)}
        style={{
          cursor: 'pointer',
          marginRight: '8px',
          textDecoration: tugas.selesai ? 'line-through' : 'none',
        }}
      >
        {tugas.teks}
      </span>
      <button onClick={() => onHapus(tugas.id)}>Hapus</button>
    </li>
  );
}

function TodoList({ daftar, onToggle, onHapus }) {
  if (daftar.length === 0) {
    return <p>Belum ada tugas.</p>;
  }

  return (
    <ul>
      {daftar.map((t) => (
        <TodoItem key={t.id} tugas={t} onToggle={onToggle} onHapus={onHapus} />
      ))}
    </ul>
  );
}

function TodoApp() {
  const [daftar, setDaftar] = useState([]);

  const tambah = (teks) =>
    setDaftar([...daftar, { id: Date.now(), teks, selesai: false }]);

  const toggle = (id) =>
    setDaftar(daftar.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));

  const hapus = (id) =>
    setDaftar(daftar.filter((t) => t.id !== id));

  const selesai = daftar.filter((t) => t.selesai).length;

  return (
    <div className='card'>
      <TodoForm onTambah={tambah} />
      <TodoList daftar={daftar} onToggle={toggle} onHapus={hapus} />
      <p>{selesai} dari {daftar.length} tugas selesai</p>
    </div>
  );
}

export default TodoApp;