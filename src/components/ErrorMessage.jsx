export default function ErrorMessage({ title, text, onRetry }) {
  return (
    <div className="error-message">
      <span className="material-symbols-outlined error-message__icon">error</span>
      <h2 className="error-message__title">{title || 'Algo salió mal'}</h2>
      <p className="error-message__text">{text || 'Ha ocurrido un error inesperado. Inténtalo de nuevo.'}</p>
      {onRetry && (
        <button className="error-message__btn" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
