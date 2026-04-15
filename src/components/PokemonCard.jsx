import { forwardRef } from 'react';
import TypeBadge from './TypeBadge';
import PokeballIcon from './PokeballIcon';
import { TYPE_TRANSLATIONS, getArtworkUrl } from '../services/pokeApi';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from './Toast';

const PokemonCard = forwardRef(function PokemonCard({ pokemon, onClick }, ref) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const captured = isFavorite(pokemon.id);

  const number = `#${String(pokemon.id).padStart(3, '0')}`;
  const artwork = getArtworkUrl(pokemon.id);
  const name = pokemon.spanishName || pokemon.name;
  const genus = pokemon.genus || '';

  const handleCapture = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFavorite({
      id: pokemon.id,
      name,
      nameEn: pokemon.name,
      types: pokemon.types,
      artwork,
      number,
    });
    showToast(
      captured ? `${name} ha sido liberado` : `¡${name} capturado!`,
      captured ? 'info' : 'success'
    );
  };

  return (
    <article className="pokemon-card" ref={ref} onClick={() => onClick(pokemon.id)}>
      <div className="pokemon-card__image-wrapper">
        <img className="pokemon-card__image" alt={name} src={artwork} loading="lazy" />
      </div>
      <span className="pokemon-card__number">{number}</span>
      <div className="pokemon-card__info">
        <h3 className="pokemon-card__name">{name}</h3>
        <div className="pokemon-card__types">
          {pokemon.types.map(t => <TypeBadge key={t} type={t} />)}
        </div>
        <div className="pokemon-card__footer">
          <p className="pokemon-card__category">{genus}</p>
          <button
            className={`pokemon-card__capture-btn ${captured ? 'pokemon-card__capture-btn--active' : ''}`}
            onClick={handleCapture}
            aria-label={captured ? 'Liberar' : 'Capturar'}
          >
            <PokeballIcon size={24} />
          </button>
        </div>
      </div>
    </article>
  );
});

export default PokemonCard;
