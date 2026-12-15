import { useState } from 'react';

function StatusBadge({ isOnline }) {
  return (
    <span style={{ color: isOnline ? 'green' : 'red' }}>
      {isOnline ? 'Online' : 'Offline'}
    </span>
  );
}

function Notification({ count }) {
  return (
    <div>
      {count > 0 && <p>Ada {count} notifikasi baru.</p>}
      {count === 0 && <p>Tidak ada notifikasi baru.</p>}
    </div>
  );
}

function AdminPanel({ isAdmin }) {
  if (!isAdmin) {
    return <p>Akses ditolak. Anda bukan admin.</p>;
  }
  return <p>Panel Admin: selamat datang!</p>;
}

function Notifikasi() {
  const [online, setOnline] = useState(true);
  const [count, setCount] = useState(0);
  const [admin, setAdmin] = useState(false);

  return (
    <div className='card'>
      <p>Status: <StatusBadge isOnline={online} /></p>
      <button onClick={() => setOnline(!online)}>Toggle online</button>

      <Notification count={count} />
      <button onClick={() => setCount(count + 1)}>Tambah notifikasi</button>
      <button onClick={() => setCount(0)}>Kosongkan</button>

      <AdminPanel isAdmin={admin} />
      <button onClick={() => setAdmin(!admin)}>Toggle admin</button>
    </div>
  );
}

export default Notifikasi;