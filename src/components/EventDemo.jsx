import { useState } from 'react';

function EventDemo() {
  const [teks, setTeks] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form disubmit: ' + teks);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={teks}
        onChange={(e) => setTeks(e.target.value)}
        placeholder='Ketik sesuatu...'
      />
      <button type='submit'>Submit</button>
      <p>Anda mengetik: {teks}</p>
    </form>
  );
}

export default EventDemo;