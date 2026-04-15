const BASE_URL = 'https://pokeapi.co/api/v2';
const ARTWORK_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) return cache.get(url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(response.status === 404 ? 'NOT_FOUND' : 'NETWORK_ERROR');
  }
  const data = await response.json();
  cache.set(url, data);
  return data;
}

export function getArtworkUrl(id) {
  return `${ARTWORK_URL}/${id}.png`;
}

export async function getPokemonList(offset = 0, limit = 20) {
  const data = await fetchWithCache(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
  return {
    results: data.results,
    count: data.count,
    hasMore: !!data.next,
  };
}

export async function getPokemonDetail(nameOrId) {
  return fetchWithCache(`${BASE_URL}/pokemon/${nameOrId}`);
}

export async function getPokemonSpecies(nameOrId) {
  return fetchWithCache(`${BASE_URL}/pokemon-species/${nameOrId}`);
}

export async function getEvolutionChain(url) {
  return fetchWithCache(url);
}

export async function getTypeList() {
  const data = await fetchWithCache(`${BASE_URL}/type`);
  return data.results.filter(t => t.name !== 'unknown' && t.name !== 'shadow');
}

export async function getGenerationList() {
  const data = await fetchWithCache(`${BASE_URL}/generation`);
  return data.results;
}

export async function getGeneration(nameOrId) {
  return fetchWithCache(`${BASE_URL}/generation/${nameOrId}`);
}

export async function getType(nameOrId) {
  return fetchWithCache(`${BASE_URL}/type/${nameOrId}`);
}

export async function getAbility(nameOrId) {
  return fetchWithCache(`${BASE_URL}/ability/${nameOrId}`);
}

export async function getItem(nameOrId) {
  return fetchWithCache(`${BASE_URL}/item/${nameOrId}`);
}

export async function getItemSpanishName(name) {
  if (!name) return null;
  try {
    const data = await getItem(name);
    return data.names?.find(n => n.language.name === 'es')?.name || name;
  } catch {
    return name;
  }
}

let allPokemonNamesCache = null;

export async function getAllPokemonNames() {
  if (allPokemonNamesCache) return allPokemonNamesCache;
  const data = await fetchWithCache(`${BASE_URL}/pokemon?limit=1302`);
  allPokemonNamesCache = data.results.map(p => {
    const parts = p.url.replace(/\/$/, '').split('/');
    const id = parseInt(parts[parts.length - 1], 10);
    return { name: p.name, id };
  });
  return allPokemonNamesCache;
}

function flattenEvolutionChain(chain) {
  const stages = [];
  let current = chain;
  while (current) {
    const id = extractIdFromUrl(current.species.url);
    const evoDetail = current.evolution_details?.[0];
    stages.push({
      name: current.species.name,
      id,
      minLevel: evoDetail?.min_level || null,
      minHappiness: evoDetail?.min_happiness || null,
      item: evoDetail?.item?.name || null,
      heldItem: evoDetail?.held_item?.name || null,
      trigger: evoDetail?.trigger?.name || null,
    });
    current = current.evolves_to?.[0] || null;
  }
  return stages;
}

function extractIdFromUrl(url) {
  const parts = url.replace(/\/$/, '').split('/');
  return parseInt(parts[parts.length - 1], 10);
}

export async function getFullPokemonData(nameOrId) {
  const pokemon = await getPokemonDetail(nameOrId);
  const species = await getPokemonSpecies(pokemon.species.name);

  const spanishGenus = species.genera?.find(g => g.language.name === 'es')?.genus || '';
  const spanishName = species.names?.find(n => n.language.name === 'es')?.name || pokemon.name;

  let evolutionStages = [];
  if (species.evolution_chain?.url) {
    const evoData = await getEvolutionChain(species.evolution_chain.url);
    evolutionStages = flattenEvolutionChain(evoData.chain);
    await Promise.all(evolutionStages.map(async (stage) => {
      if (stage.item) {
        stage.itemName = await getItemSpanishName(stage.item);
      }
      if (stage.heldItem) {
        stage.heldItemName = await getItemSpanishName(stage.heldItem);
      }
    }));
  }

  const abilities = await Promise.all(
    pokemon.abilities.map(async (a) => {
      let spanishAbilityName = a.ability.name;
      let description = '';
      try {
        const abilityData = await getAbility(a.ability.name);
        const esName = abilityData.names?.find(n => n.language.name === 'es')?.name;
        if (esName) spanishAbilityName = esName;
        const esFlavorText = abilityData.flavor_text_entries?.find(
          e => e.language.name === 'es'
        )?.flavor_text;
        if (esFlavorText) description = esFlavorText;
      } catch { /* ignore */ }
      return {
        name: spanishAbilityName,
        nameEn: a.ability.name,
        isHidden: a.is_hidden,
        description,
      };
    })
  );

  return {
    id: pokemon.id,
    name: spanishName,
    nameEn: pokemon.name,
    number: `#${String(pokemon.id).padStart(4, '0')}`,
    types: pokemon.types.map(t => t.type.name),
    stats: pokemon.stats.map(s => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    height: pokemon.height / 10,
    weight: pokemon.weight / 10,
    artwork: getArtworkUrl(pokemon.id),
    genus: spanishGenus,
    evolutionChain: evolutionStages,
    generation: species.generation?.name || '',
    abilities,
  };
}

export const TYPE_TRANSLATIONS = {
  normal: 'Normal',
  fighting: 'Lucha',
  flying: 'Volador',
  poison: 'Veneno',
  ground: 'Tierra',
  rock: 'Roca',
  bug: 'Bicho',
  ghost: 'Fantasma',
  steel: 'Acero',
  fire: 'Fuego',
  water: 'Agua',
  grass: 'Planta',
  electric: 'Eléctrico',
  psychic: 'Psíquico',
  ice: 'Hielo',
  dragon: 'Dragón',
  dark: 'Siniestro',
  fairy: 'Hada',
};

export const STAT_TRANSLATIONS = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. Especial',
  'special-defense': 'Def. Especial',
  speed: 'Velocidad',
};

export const STAT_COLORS = {
  hp: 'hp',
  attack: 'attack',
  defense: 'defense',
  'special-attack': 'sp-attack',
  'special-defense': 'sp-defense',
  speed: 'speed',
};

export const GENERATION_TRANSLATIONS = {
  'generation-i': 'Gen I (Kanto)',
  'generation-ii': 'Gen II (Johto)',
  'generation-iii': 'Gen III (Hoenn)',
  'generation-iv': 'Gen IV (Sinnoh)',
  'generation-v': 'Gen V (Unova)',
  'generation-vi': 'Gen VI (Kalos)',
  'generation-vii': 'Gen VII (Alola)',
  'generation-viii': 'Gen VIII (Galar)',
  'generation-ix': 'Gen IX (Paldea)',
};
