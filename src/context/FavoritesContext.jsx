import { createContext, useContext, useState, useCallback } from 'react';

const FavoritesContext = createContext(null);

function loadFavorites() {
  try {
    const stored = localStorage.getItem('pokedex-favorites');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveFavorites(favorites) {
  localStorage.setItem('pokedex-favorites', JSON.stringify(favorites));
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites);

  const addFavorite = useCallback((pokemon) => {
    setFavorites(prev => {
      if (prev.some(p => p.id === pokemon.id)) return prev;
      const next = [...prev, {
        id: pokemon.id,
        name: pokemon.name,
        nameEn: pokemon.nameEn,
        types: pokemon.types,
        artwork: pokemon.artwork,
        number: pokemon.number,
      }];
      saveFavorites(next);
      return next;
    });
  }, []);

  const removeFavorite = useCallback((pokemonId) => {
    setFavorites(prev => {
      const next = prev.filter(p => p.id !== pokemonId);
      saveFavorites(next);
      return next;
    });
  }, []);

  const isFavorite = useCallback((pokemonId) => {
    return favorites.some(p => p.id === pokemonId);
  }, [favorites]);

  const toggleFavorite = useCallback((pokemon) => {
    if (favorites.some(p => p.id === pokemon.id)) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite(pokemon);
    }
  }, [favorites, addFavorite, removeFavorite]);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  return ctx;
}
