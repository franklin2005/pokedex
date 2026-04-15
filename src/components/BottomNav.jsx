export default function BottomNav({ currentPage, onNavigate }) {
  return (
    <nav className="bottom-nav">
      <button
        className={`bottom-nav__item ${currentPage === 'list' ? 'bottom-nav__item--active' : ''}`}
        onClick={() => onNavigate('list')}
      >
        <span className="material-symbols-outlined bottom-nav__icon">capture</span>
        <span className="bottom-nav__label">Pokédex</span>
      </button>
      <button
        className={`bottom-nav__item ${currentPage === 'favorites' ? 'bottom-nav__item--active' : ''}`}
        onClick={() => onNavigate('favorites')}
      >
        <span
          className="material-symbols-outlined bottom-nav__icon"
          style={currentPage === 'favorites' ? { fontVariationSettings: "'FILL' 1" } : undefined}
        >star</span>
        <span className="bottom-nav__label">Favoritos</span>
      </button>
    </nav>
  );
}
