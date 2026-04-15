import { useState, useCallback } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import PokemonList from './pages/PokemonList';
import PokemonDetail from './pages/PokemonDetail';
import Favorites from './pages/Favorites';

export default function App() {
  const [page, setPage] = useState('list');
  const [selectedPokemonId, setSelectedPokemonId] = useState(null);

  const navigate = useCallback((target) => {
    setPage(target);
    setSelectedPokemonId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectPokemon = useCallback((id) => {
    setSelectedPokemonId(id);
    setPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setPage('list');
    setSelectedPokemonId(null);
  }, []);

  const currentPage = page === 'detail' ? 'list' : page;

  return (
    <>
      <Header currentPage={currentPage} onNavigate={navigate} />
      {page === 'list' && (
        <PokemonList onSelectPokemon={handleSelectPokemon} />
      )}
      {page === 'detail' && selectedPokemonId && (
        <PokemonDetail
          pokemonId={selectedPokemonId}
          onBack={handleBack}
          onSelectPokemon={handleSelectPokemon}
        />
      )}
      {page === 'favorites' && (
        <Favorites onSelectPokemon={handleSelectPokemon} onNavigate={navigate} />
      )}
      <BottomNav currentPage={currentPage} onNavigate={navigate} />
    </>
  );
}
