function StudentCard({ nama, nim, jurusan }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>NIM: {nim}</p>
      <p>Jurusan: {jurusan}</p>
    </div>
  );
}

export default StudentCard;