import { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import TypeBadge from '../components/TypeBadge';
import PokeballIcon from '../components/PokeballIcon';
import { getFullPokemonData, STAT_TRANSLATIONS, STAT_COLORS, getArtworkUrl } from '../services/pokeApi';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../components/Toast';

const MAX_STAT = 255;

export default function PokemonDetail({ pokemonId, onBack, onSelectPokemon }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getFullPokemonData(pokemonId).then(d => {
      if (!cancelled) { setData(d); setLoading(false); }
    }).catch(err => {
      if (!cancelled) { setError(err.message); setLoading(false); }
    });
    return () => { cancelled = true; };
  }, [pokemonId]);

  if (loading) return <main className="main main--detail"><Spinner text="Cargando datos del Pokémon..." /></main>;
  if (error) return (
    <main className="main main--detail">
      <ErrorMessage
        title={error === 'NOT_FOUND' ? 'Pokémon no encontrado' : 'Error de conexión'}
        text={error === 'NOT_FOUND' ? 'Este Pokémon no existe en la Pokédex.' : 'No se pudo cargar la información.'}
        onRetry={onBack}
      />
    </main>
  );
  if (!data) return null;

  const captured = isFavorite(data.id);

  const handleCapture = () => {
    toggleFavorite({
      id: data.id,
      name: data.name,
      nameEn: data.nameEn,
      types: data.types,
      artwork: data.artwork,
      number: data.number,
    });
    showToast(
      captured ? `${data.name} ha sido liberado` : `¡${data.name} capturado!`,
      captured ? 'info' : 'success'
    );
  };

  return (
    <main className="main main--detail">
      <button className="back-btn" onClick={onBack}>
        <span className="material-symbols-outlined">arrow_back</span>
        Volver
      </button>

      <header className="detail-header">
        <div className="detail-header__top">
          <span className="detail-header__number">{data.number}</span>
          <h1 className="detail-header__title">{data.name}</h1>
        </div>
        <div className="detail-header__types">
          {data.types.map(t => <TypeBadge key={t} type={t} />)}
        </div>
      </header>

      <div className="detail-layout">
        <section className="detail-hero">
          <div className="detail-hero__background pokeball-watermark"></div>
          <div className="detail-hero__image-wrapper">
            <img className="detail-hero__image" alt={data.name} src={data.artwork} />
          </div>
          <button
            className={`detail-hero__capture-btn ${captured ? 'detail-hero__capture-btn--active' : ''}`}
            onClick={handleCapture}
            aria-label={captured ? 'Liberar' : 'Capturar'}
          >
            <PokeballIcon size={30} />
          </button>
        </section>

        {data.abilities && data.abilities.length > 0 && (
          <section className="abilities-card">
            <div className="abilities-card__header">
              <span className="material-symbols-outlined">bolt</span>
              <h2 className="abilities-card__title">Habilidades</h2>
            </div>
            <ul className="abilities-card__list">
              {data.abilities.map(ability => (
                <li
                  className={`abilities-card__item ${ability.isHidden ? 'abilities-card__item--hidden' : ''}`}
                  key={ability.nameEn}
                >
                  <div className="abilities-card__item-header">
                    <span className="abilities-card__name">{ability.name}</span>
                    {ability.isHidden && (
                      <span className="abilities-card__badge">Habilidad oculta</span>
                    )}
                  </div>
                  {ability.description && (
                    <p className="abilities-card__description">{ability.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="detail-sidebar">
          <section className="stats-card">
            <div className="stats-card__header">
              <span className="material-symbols-outlined">analytics</span>
              <h2 className="stats-card__title">Estadísticas base</h2>
            </div>
            <div className="stats-card__list">
              {data.stats.map(stat => (
                <div className="stat-bar" key={stat.name}>
                  <div className="stat-bar__header">
                    <span className="stat-bar__label">{STAT_TRANSLATIONS[stat.name] || stat.name}</span>
                    <span className="stat-bar__value">{stat.value}</span>
                  </div>
                  <div className="stat-bar__track">
                    <div
                      className={`stat-bar__fill stat-bar__fill--${STAT_COLORS[stat.name] || 'hp'}`}
                      style={{ width: `${Math.round((stat.value / MAX_STAT) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {data.evolutionChain.length > 1 && (
            <section className="evolution-chain">
              <div className="evolution-chain__header">
                <span className="material-symbols-outlined">auto_awesome</span>
                <h2 className="evolution-chain__title">Cadena evolutiva</h2>
              </div>
              <div className="evolution-chain__stages">
                {data.evolutionChain.map((stage, i) => {
                  const isCurrent = stage.id === data.id;

                  let evoLabel = '???';
                  if (stage.minLevel) {
                    evoLabel = `NVL ${stage.minLevel}`;
                  } else if (stage.minHappiness) {
                    evoLabel = 'Amistad más nivel';
                  } else if (stage.itemName || stage.item) {
                    evoLabel = stage.itemName || stage.item;
                  } else if (stage.heldItemName || stage.heldItem) {
                    evoLabel = `Llevar: ${stage.heldItemName || stage.heldItem}`;
                  } else if (stage.trigger === 'trade') {
                    evoLabel = 'Intercambio';
                  } else if (stage.trigger) {
                    evoLabel = stage.trigger;
                  }

                  return (
                    <div key={stage.id} style={{ display: 'contents' }}>
                      {i > 0 && (
                        <>
                          <div className="evolution-chain__connector">
                            <span className="evolution-chain__connector-label">
                              {evoLabel}
                            </span>
                          </div>
                          <div className="evolution-chain__arrow">
                            <span className="material-symbols-outlined">keyboard_arrow_down</span>
                          </div>
                        </>
                      )}
                      <div
                        className={`evolution-chain__stage ${isCurrent ? 'evolution-chain__stage--current' : ''}`}
                        onClick={() => { if (!isCurrent) onSelectPokemon(stage.id); }}
                      >
                        <div className="evolution-chain__image-wrapper">
                          <img className="evolution-chain__image" alt={stage.name} src={getArtworkUrl(stage.id)} />
                        </div>
                        <span className="evolution-chain__name">{stage.name}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className="info-grid">
            <div className="info-grid__item">
              <span className="info-grid__label">Altura</span>
              <span className="info-grid__value">{data.height} m</span>
            </div>
            <div className="info-grid__item">
              <span className="info-grid__label">Peso</span>
              <span className="info-grid__value">{data.weight} kg</span>
            </div>
          </div>
        </div>
      </div>

      <div className="blob-decoration blob-decoration--top-right"></div>
      <div className="blob-decoration blob-decoration--bottom-left"></div>
    </main>
  );
}
