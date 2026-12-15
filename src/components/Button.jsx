function Button({ text = 'Klik Saya', color = 'blue' }) {
  return (
    <button className='primary-button' data-color={color}>
      {text}
    </button>
  );
}

export default Button;