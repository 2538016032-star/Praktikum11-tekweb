import { useState } from 'react';

function TodoForm({ onTambah }) {
  const [teks, setTeks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi: input tidak boleh kosong
    if (teks.trim() === '') {
      setError('Tugas tidak boleh kosong.');
      return;
    }

    onTambah(teks.trim());
    setTeks('');   // kosongkan input setelah submit
    setError('');
  };

  const handleChange = (e) => {
    setTeks(e.target.value);
    if (error) setError('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form-row">
        <input
          type="text"
          value={teks}
          onChange={handleChange}
          placeholder="Tulis tugas baru..."
          aria-label="Tugas baru"
          aria-invalid={error !== ''}
        />
        <button type="submit" className="btn-primary">Tambah</button>
      </div>
      {/* Conditional rendering: pesan error hanya tampil jika ada error */}
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}

export default TodoForm;