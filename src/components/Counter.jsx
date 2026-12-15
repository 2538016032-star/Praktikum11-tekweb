import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Tambah</button>
      <button onClick={() => setCount(prev => Math.max(0, prev - 1))}>Kurang</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;