import { useFavorites } from '../context/FavoritesContext';
import TypeBadge from '../components/TypeBadge';
import { useToast } from '../components/Toast';
import { getArtworkUrl } from '../services/pokeApi';

export default function Favorites({ onSelectPokemon, onNavigate }) {
  const { favorites, removeFavorite } = useFavorites();
  const { showToast } = useToast();

  const handleRelease = (pokemon) => {
    removeFavorite(pokemon.id);
    showToast(`${pokemon.name} ha sido liberado`, 'info');
  };

  if (favorites.length === 0) {
    return (
      <main className="main main--favorites">
        <div className="favorites-header">
          <span className="favorites-header__tag">Registro de capturas</span>
          <h1 className="favorites-header__title">Mi Colección Pokéball</h1>
        </div>
        <div className="empty-state">
          <div className="empty-state__icon-wrapper">
            <span className="material-symbols-outlined">capture</span>
          </div>
          <h2 className="empty-state__title">Archivos vacíos</h2>
          <p className="empty-state__text">
            ¡Aún no has capturado ningún Pokémon! Ve al explorador para comenzar tu viaje.
          </p>
          <button className="empty-state__btn" onClick={() => onNavigate('list')}>
            Abrir explorador
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="main main--favorites">
      <div className="favorites-header">
        <span className="favorites-header__tag">Registro de capturas</span>
        <h1 className="favorites-header__title">Mi Colección Pokéball</h1>
      </div>

      <div className="favorites-grid">
        {favorites.map(pokemon => (
          <article className="favorite-card" key={pokemon.id}>
            <span className="favorite-card__number">{pokemon.number}</span>
            <div className="favorite-card__image-wrapper">
              <img
                className="favorite-card__image"
                alt={pokemon.name}
                src={pokemon.artwork || getArtworkUrl(pokemon.id)}
                onClick={() => onSelectPokemon(pokemon.id)}
              />
            </div>
            <h3 className="favorite-card__name" onClick={() => onSelectPokemon(pokemon.id)}>
              {pokemon.name}
            </h3>
            <div className="favorite-card__types">
              {pokemon.types.map(t => <TypeBadge key={t} type={t} />)}
            </div>
            <div className="favorite-card__actions">
              <button
                className="favorite-card__btn favorite-card__btn--view"
                onClick={() => onSelectPokemon(pokemon.id)}
              >
                <span className="material-symbols-outlined">visibility</span>
                Ver detalles
              </button>
              <button
                className="favorite-card__btn favorite-card__btn--release"
                onClick={() => handleRelease(pokemon)}
              >
                <span className="material-symbols-outlined">logout</span>
                Liberar
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
