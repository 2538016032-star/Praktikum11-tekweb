function MahasiswaList() {
  const mahasiswa = [
    { id: 1, nama: 'Aurelia Naura Rahman', nilai: 90 },
    { id: 2, nama: 'Andi', nilai: 88 },
    { id: 3, nama: 'Budi', nilai: 75 },
    { id: 4, nama: 'Citra', nilai: 92 },
  ];

  return (
    <div>
      <ul>
        {mahasiswa.map((mhs) => (
          <li key={mhs.id}>
            {mhs.nama} - Nilai: {mhs.nilai}
            {mhs.nilai >= 80 && ' ⭐'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MahasiswaList;