import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';

export default function Header({ currentPage, onNavigate }) {
  const { theme, toggleTheme } = useTheme();
  const { favorites } = useFavorites();

  return (
    <header className="header">
      <nav className="header__inner">
        <div className="header__brand">
          <span className="header__logo" onClick={() => onNavigate('list')}>
            La Enciclopedia Viviente
          </span>
        </div>
        <div className="header__nav">
          <button
            className={`header__nav-link ${currentPage === 'list' ? 'header__nav-link--active' : ''}`}
            onClick={() => onNavigate('list')}
          >
            Pokédex
          </button>
          <button
            className={`header__nav-link ${currentPage === 'favorites' ? 'header__nav-link--active' : ''}`}
            onClick={() => onNavigate('favorites')}
          >
            Favoritos
          </button>
        </div>
        <div className="header__actions">
          <div className="header__fav-count">
            <button
              className="header__action-btn"
              onClick={() => onNavigate('favorites')}
              aria-label="Favoritos"
            >
              <span className="material-symbols-outlined"
                style={favorites.length > 0 ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >favorite</span>
            </button>
            {favorites.length > 0 && (
              <span className="header__fav-badge">{favorites.length}</span>
            )}
          </div>
          <button className="header__action-btn" onClick={toggleTheme} aria-label="Cambiar tema">
            <span className="material-symbols-outlined">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
