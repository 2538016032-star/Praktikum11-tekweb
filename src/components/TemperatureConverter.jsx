import { useState } from 'react';

function TemperatureInput({ label, value, onChange }) {
  return (
    <div>
      <label>{label}: </label>
      <input
        type='number'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function TemperatureDisplay({ celsius }) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return (
    <div>
      <p>{celsius}°C = {fahrenheit.toFixed(1)}°F</p>
      {celsius >= 100 && <p>Air mendidih!</p>}
    </div>
  );
}

function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0);

  return (
    <div className='card'>
      <TemperatureInput label='Celcius' value={celsius} onChange={setCelsius} />
      <TemperatureDisplay celsius={Number(celsius)} />
    </div>
  );
}

export default TemperatureConverter;