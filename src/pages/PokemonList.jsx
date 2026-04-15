import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import PokemonCard from '../components/PokemonCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import {
  getPokemonList, getPokemonDetail, getPokemonSpecies,
  getType, getGeneration, getAllPokemonNames,
  TYPE_TRANSLATIONS, GENERATION_TRANSLATIONS,
} from '../services/pokeApi';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';

const TYPES_LIST = Object.keys(TYPE_TRANSLATIONS);
const GENERATIONS_LIST = Object.keys(GENERATION_TRANSLATIONS);
const PAGE_SIZE = 20;
const SEARCH_DISPLAY_LIMIT = 40;
const MAX_TYPE_SELECTION = 2;

function enrichPokemon(detail, species) {
  const spanishName = species?.names?.find(n => n.language.name === 'es')?.name || '';
  const genus = species?.genera?.find(g => g.language.name === 'es')?.genus || '';
  return {
    id: detail.id,
    name: detail.name,
    spanishName,
    types: detail.types.map(t => t.type.name),
    genus,
  };
}

async function loadPokemonDetails(nameOrId) {
  const detail = await getPokemonDetail(nameOrId);
  let species = null;
  try { species = await getPokemonSpecies(detail.name); } catch { /* ignore */ }
  return enrichPokemon(detail, species);
}

async function loadBatch(names) {
  const promises = names.map(async (entry) => {
    try { return await loadPokemonDetails(entry.name || entry); }
    catch { return null; }
  });
  return (await Promise.all(promises)).filter(Boolean);
}

export default function PokemonList({ onSelectPokemon }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);

  const [allNames, setAllNames] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searching, setSearching] = useState(false);

  const [activeTypes, setActiveTypes] = useState([]);
  const [activeGeneration, setActiveGeneration] = useState(null);
  const [filteredPokemon, setFilteredPokemon] = useState(null);
  const [filterLoading, setFilterLoading] = useState(false);

  const [typeIds, setTypeIds] = useState(null);
  const [genIds, setGenIds] = useState(null);

  const searchTimeout = useRef(null);

  useEffect(() => {
    getAllPokemonNames().then(setAllNames).catch(() => {});
  }, []);

  const fetchPokemonBatch = useCallback(async (currentOffset) => {
    const listData = await getPokemonList(currentOffset, PAGE_SIZE);
    const details = await loadBatch(listData.results);
    return { details, hasMore: listData.hasMore };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchPokemonBatch(0).then(({ details, hasMore: more }) => {
      if (cancelled) return;
      setPokemon(details);
      setHasMore(more);
      setOffset(PAGE_SIZE);
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setError('NETWORK_ERROR');
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [fetchPokemonBatch]);

  const isFiltering = activeTypes.length > 0 || activeGeneration;

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore || isFiltering || searchQuery) return;
    setLoadingMore(true);
    fetchPokemonBatch(offset).then(({ details, hasMore: more }) => {
      setPokemon(prev => [...prev, ...details]);
      setHasMore(more);
      setOffset(prev => prev + PAGE_SIZE);
      setLoadingMore(false);
    }).catch(() => { setLoadingMore(false); });
  }, [loadingMore, hasMore, offset, isFiltering, searchQuery, fetchPokemonBatch]);

  const scrollRef = useInfiniteScroll(loadMore, hasMore && !isFiltering && !searchQuery);

  const handleSearchInput = useCallback((query) => {
    setSearchQuery(query);
    if (searchTimeout.current) clearTimeout(searchTimeout.current);

    if (!query.trim()) {
      setSearchResults(null);
      setSearching(false);
      return;
    }

    searchTimeout.current = setTimeout(async () => {
      setSearching(true);
      const q = query.toLowerCase().trim();

      const isNumeric = /^\d+$/.test(q);
      let matches;
      if (isNumeric) {
        matches = allNames.filter(p => String(p.id) === q || String(p.id).startsWith(q));
      } else {
        matches = allNames.filter(p => p.name.startsWith(q));
      }

      const toLoad = matches.slice(0, SEARCH_DISPLAY_LIMIT);
      const details = await loadBatch(toLoad);
      setSearchResults(details.sort((a, b) => a.id - b.id));
      setSearching(false);
    }, 300);
  }, [allNames]);

  // --- CARGA DE IDS DE TIPOS (hasta 2, intersectados) ---
  useEffect(() => {
    if (activeTypes.length === 0) { setTypeIds(null); return; }
    let cancelled = false;

    Promise.all(activeTypes.map(t => getType(t))).then(results => {
      if (cancelled) return;
      const idSets = results.map(data =>
        new Set(data.pokemon.map(p => {
          const parts = p.pokemon.url.replace(/\/$/, '').split('/');
          return parseInt(parts[parts.length - 1], 10);
        }))
      );
      let finalIds = idSets[0];
      for (let i = 1; i < idSets.length; i++) {
        finalIds = new Set([...finalIds].filter(id => idSets[i].has(id)));
      }
      setTypeIds(finalIds);
    }).catch(() => { if (!cancelled) setTypeIds(new Set()); });

    return () => { cancelled = true; };
  }, [activeTypes]);

  useEffect(() => {
    if (!activeGeneration) { setGenIds(null); return; }
    let cancelled = false;
    getGeneration(activeGeneration).then(data => {
      if (cancelled) return;
      const ids = new Set(data.pokemon_species.map(s => {
        const parts = s.url.replace(/\/$/, '').split('/');
        return parseInt(parts[parts.length - 1], 10);
      }));
      setGenIds(ids);
    }).catch(() => { if (!cancelled) setGenIds(new Set()); });
    return () => { cancelled = true; };
  }, [activeGeneration]);

  useEffect(() => {
    if (activeTypes.length === 0 && !activeGeneration) {
      setFilteredPokemon(null);
      return;
    }

    if ((activeTypes.length > 0 && typeIds === null) || (activeGeneration && genIds === null)) return;

    let cancelled = false;
    setFilterLoading(true);

    let matchingNames;
    if (typeIds && genIds) {
      matchingNames = allNames.filter(p => typeIds.has(p.id) && genIds.has(p.id));
    } else if (typeIds) {
      matchingNames = allNames.filter(p => typeIds.has(p.id));
    } else {
      matchingNames = allNames.filter(p => genIds.has(p.id));
    }

    matchingNames.sort((a, b) => a.id - b.id);
    const toLoad = matchingNames.slice(0, 80);

    loadBatch(toLoad).then(results => {
      if (cancelled) return;
      setFilteredPokemon(results.sort((a, b) => a.id - b.id));
      setFilterLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setFilteredPokemon([]);
      setFilterLoading(false);
    });

    return () => { cancelled = true; };
  }, [typeIds, genIds, activeTypes, activeGeneration, allNames]);

  const baseList = filteredPokemon || pokemon;

  const displayPokemon = useMemo(() => {
    if (!searchQuery.trim()) return baseList;
    if (searchResults !== null && !isFiltering) return searchResults;
    if (searchResults !== null && isFiltering) {
      const q = searchQuery.toLowerCase().trim();
      const isNumeric = /^\d+$/.test(q);
      return baseList.filter(p => {
        if (isNumeric) return String(p.id).startsWith(q);
        return p.name.startsWith(q) || (p.spanishName && p.spanishName.toLowerCase().startsWith(q));
      });
    }
    return baseList;
  }, [baseList, searchQuery, searchResults, isFiltering]);

  const handleTypeClick = useCallback((type) => {
    setActiveTypes(prev => {
      if (prev.includes(type)) {
        return prev.filter(t => t !== type);
      }
      if (prev.length >= MAX_TYPE_SELECTION) {
        return [type];
      }
      return [...prev, type];
    });
  }, []);

  const handleGenerationChange = useCallback((gen) => {
    setActiveGeneration(gen || null);
  }, []);

  const clearTypeFilter = useCallback(() => {
    setActiveTypes([]);
  }, []);

  if (error && !pokemon.length) {
    return (
      <main className="main main--listado">
        <ErrorMessage
          title="Error de conexión"
          text="No se pudo conectar con la Pokédex. Comprueba tu conexión a internet."
          onRetry={() => window.location.reload()}
        />
      </main>
    );
  }

  const showSpinner = loading || filterLoading || searching;
  const noResults = !showSpinner && searchQuery.trim() && displayPokemon.length === 0;

  return (
    <main className="main main--listado pokeball-watermark">
      <section className="search-section">
        <div className="search-section__row">
          <div className="search-bar">
            <label className="search-bar__label" htmlFor="pokemon-search">Búsqueda global</label>
            <div className="search-bar__wrapper">
              <span className="material-symbols-outlined search-bar__icon">search</span>
              <input
                className="search-bar__input"
                id="pokemon-search"
                type="text"
                placeholder="Buscar por nombre o ID..."
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
              />
            </div>
          </div>
          <div className="region-select">
            <label className="region-select__label" htmlFor="region-filter">Región</label>
            <div className="region-select__wrapper">
              <select
                className="region-select__select"
                id="region-filter"
                value={activeGeneration || ''}
                onChange={(e) => handleGenerationChange(e.target.value)}
              >
                <option value="">Todas las generaciones</option>
                {GENERATIONS_LIST.map(gen => (
                  <option key={gen} value={gen}>{GENERATION_TRANSLATIONS[gen]}</option>
                ))}
              </select>
              <span className="material-symbols-outlined region-select__icon">expand_more</span>
            </div>
          </div>
        </div>

        <div className="filter">
          <button
            className={`filter__chip ${activeTypes.length === 0 ? 'filter__chip--active' : ''}`}
            onClick={clearTypeFilter}
          >
            Todos los tipos
          </button>
          {TYPES_LIST.map(type => (
            <button
              key={type}
              className={`filter__chip ${activeTypes.includes(type) ? 'filter__chip--active' : ''}`}
              onClick={() => handleTypeClick(type)}
            >
              <span className="filter__chip-dot" style={{ backgroundColor: `var(--type-${type})` }}></span>
              {TYPE_TRANSLATIONS[type]}
            </button>
          ))}
        </div>
      </section>

      {showSpinner && <Spinner />}

      {noResults && (
        <ErrorMessage
          title="Sin resultados"
          text={`No se encontró ningún Pokémon con "${searchQuery}"${isFiltering ? ' y los filtros seleccionados' : ''}. Prueba con otro término.`}
        />
      )}

      {!showSpinner && (
        <div className="pokemon-grid">
          {displayPokemon.map((p, i) => (
            <PokemonCard
              key={p.id}
              pokemon={p}
              onClick={onSelectPokemon}
              ref={i === displayPokemon.length - 1 && !isFiltering && !searchQuery ? scrollRef : null}
            />
          ))}
        </div>
      )}

      {loadingMore && !isFiltering && !searchQuery && <Spinner />}
    </main>
  );
}
