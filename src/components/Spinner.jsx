export default function Spinner({ text = 'Escaneando más entradas...' }) {
  return (
    <div className="spinner">
      <div className="spinner__circle"></div>
      <p className="spinner__text">{text}</p>
    </div>
  );
}
