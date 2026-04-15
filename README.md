# La Enciclopedia Viviente — Pokédex

<p align="center">
  <img src="screenshots/list-light.png" alt="Pokédex — Vista principal" width="700" />
</p>

> **[English version below](#english)**

---

## Español

### Descripción

Aplicación web tipo Pokédex que permite explorar, buscar y guardar Pokémon como favoritos. Consume datos en tiempo real de la [PokeAPI](https://pokeapi.co/) y presenta la información de forma visual e interactiva con un diseño responsive y soporte para modo oscuro.

### Capturas de pantalla

#### Listado de Pokémon

<p align="center">
  <img src="screenshots/list-light.png" alt="Listado modo claro" width="700" />
</p>

#### Modo oscuro

<p align="center">
  <img src="screenshots/list-dark.png" alt="Listado modo oscuro" width="700" />
</p>

#### Detalle de Pokémon

<p align="center">
  <img src="screenshots/detail.png" alt="Vista de detalle" width="700" />
</p>

#### Habilidades y cadena evolutiva

<p align="center">
  <img src="screenshots/detail-abilities.png" alt="Habilidades y evolución" width="700" />
</p>

#### Colección de favoritos

<p align="center">
  <img src="screenshots/favorites.png" alt="Favoritos" width="700" />
</p>

#### Vista móvil

<p align="center">
  <img src="screenshots/mobile.png" alt="Vista móvil" width="300" />
</p>

### Funcionalidades

- **Explorador de Pokémon** con listado paginado e infinite scroll.
- **Búsqueda dinámica** por nombre o ID (filtra mientras escribes).
- **Filtros combinables**: filtra por hasta 2 tipos simultáneamente y/o por generación.
- **Vista de detalle** con estadísticas base (barras visuales), habilidades (con indicador de habilidad oculta), cadena evolutiva con método de evolución (nivel, amistad, objeto, intercambio), altura y peso.
- **Sistema de favoritos** — captura Pokémon en tu Pokéball y gestiona tu colección. Persistencia en LocalStorage.
- **Modo oscuro / claro** con persistencia en LocalStorage.
- **Diseño responsive** adaptado a escritorio, tablet y móvil.
- **Manejo de errores** — errores de red y Pokémon no encontrado con feedback visual.
- **Indicadores de carga** (spinners) durante las peticiones.
- **Notificaciones toast** para acciones de captura y liberación.
- **Todos los textos en español** — nombres, tipos, estadísticas, habilidades y generaciones traducidos.

### Stack tecnológico

| Categoría | Tecnología |
|-----------|-----------|
| Framework | React 19 (Vite) |
| Estilos | CSS3 nativo (metodología BEM) |
| Lenguaje | JavaScript (ES Modules) |
| API | [PokeAPI v2](https://pokeapi.co/) |
| Persistencia | LocalStorage |
| Dependencias externas | Ninguna (solo React + Vite) |

### Estructura del proyecto

```
pokedex/
├── public/
├── src/
│   ├── components/       # Componentes reutilizables
│   │   ├── BottomNav.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Header.jsx
│   │   ├── PokeballIcon.jsx
│   │   ├── PokemonCard.jsx
│   │   ├── Spinner.jsx
│   │   ├── Toast.jsx
│   │   └── TypeBadge.jsx
│   ├── context/          # Contextos de React
│   │   ├── FavoritesContext.jsx
│   │   └── ThemeContext.jsx
│   ├── hooks/            # Hooks personalizados
│   │   └── useInfiniteScroll.js
│   ├── pages/            # Páginas principales
│   │   ├── Favorites.jsx
│   │   ├── PokemonDetail.jsx
│   │   └── PokemonList.jsx
│   ├── services/         # Comunicación con la API
│   │   └── pokeApi.js
│   ├── styles/           # Estilos globales
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── screenshots/          # Capturas de pantalla
├── index.html
├── package.json
└── vite.config.js
```

### Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/pokedex.git
cd pokedex

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

### API utilizada

Todos los datos provienen de [PokeAPI](https://pokeapi.co/), una API REST gratuita y abierta con información completa sobre el universo Pokémon.

Endpoints principales:
- `GET /pokemon/{name or id}` — datos básicos, tipos, estadísticas, habilidades
- `GET /pokemon-species/{name or id}` — nombres traducidos, género, cadena evolutiva
- `GET /evolution-chain/{id}` — cadena evolutiva completa
- `GET /ability/{name or id}` — detalle de habilidades
- `GET /item/{name or id}` — nombre de objetos en español
- `GET /type/{name or id}` — Pokémon por tipo
- `GET /generation/{name or id}` — Pokémon por generación

---

<a id="english"></a>

## English

### Description

A Pokédex web application that lets you explore, search, and save Pokémon as favorites. It consumes real-time data from [PokeAPI](https://pokeapi.co/) and presents information in a visual, interactive way with a responsive design and dark mode support.

### Screenshots

#### Pokémon List

<p align="center">
  <img src="screenshots/list-light.png" alt="List view — light mode" width="700" />
</p>

#### Dark Mode

<p align="center">
  <img src="screenshots/list-dark.png" alt="List view — dark mode" width="700" />
</p>

#### Pokémon Detail

<p align="center">
  <img src="screenshots/detail.png" alt="Detail view" width="700" />
</p>

#### Abilities & Evolution Chain

<p align="center">
  <img src="screenshots/detail-abilities.png" alt="Abilities and evolution" width="700" />
</p>

#### Favorites Collection

<p align="center">
  <img src="screenshots/favorites.png" alt="Favorites" width="700" />
</p>

#### Mobile View

<p align="center">
  <img src="screenshots/mobile.png" alt="Mobile view" width="300" />
</p>

### Features

- **Pokémon explorer** with paginated list and infinite scroll.
- **Dynamic search** by name or ID (filters as you type).
- **Combinable filters**: filter by up to 2 types simultaneously and/or by generation.
- **Detail view** with base stats (visual bars), abilities (hidden ability indicator), evolution chain with evolution method (level, friendship, item, trade), height, and weight.
- **Favorites system** — capture Pokémon in your Pokéball and manage your collection. Persisted in LocalStorage.
- **Dark / light mode** with LocalStorage persistence.
- **Responsive design** adapted for desktop, tablet, and mobile.
- **Error handling** — network errors and Pokémon not found with visual feedback.
- **Loading indicators** (spinners) during API requests.
- **Toast notifications** for capture and release actions.
- **All text in Spanish** — names, types, stats, abilities, and generations are translated.

### Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 19 (Vite) |
| Styling | Native CSS3 (BEM methodology) |
| Language | JavaScript (ES Modules) |
| API | [PokeAPI v2](https://pokeapi.co/) |
| Persistence | LocalStorage |
| External dependencies | None (React + Vite only) |

### Project Structure

```
pokedex/
├── public/
├── src/
│   ├── components/       # Reusable components
│   │   ├── BottomNav.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Header.jsx
│   │   ├── PokeballIcon.jsx
│   │   ├── PokemonCard.jsx
│   │   ├── Spinner.jsx
│   │   ├── Toast.jsx
│   │   └── TypeBadge.jsx
│   ├── context/          # React contexts
│   │   ├── FavoritesContext.jsx
│   │   └── ThemeContext.jsx
│   ├── hooks/            # Custom hooks
│   │   └── useInfiniteScroll.js
│   ├── pages/            # Main pages
│   │   ├── Favorites.jsx
│   │   ├── PokemonDetail.jsx
│   │   └── PokemonList.jsx
│   ├── services/         # API communication
│   │   └── pokeApi.js
│   ├── styles/           # Global styles
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── screenshots/          # App screenshots
├── index.html
├── package.json
└── vite.config.js
```

### Installation & Running

```bash
# Clone the repository
git clone https://github.com/your-username/pokedex.git
cd pokedex

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### API Used

All data comes from [PokeAPI](https://pokeapi.co/), a free and open REST API with comprehensive information about the Pokémon universe.

Main endpoints:
- `GET /pokemon/{name or id}` — basic data, types, stats, abilities
- `GET /pokemon-species/{name or id}` — translated names, genus, evolution chain
- `GET /evolution-chain/{id}` — full evolution chain
- `GET /ability/{name or id}` — ability details
- `GET /item/{name or id}` — item names in Spanish
- `GET /type/{name or id}` — Pokémon by type
- `GET /generation/{name or id}` — Pokémon by generation

---

<p align="center">
  Desarrollado con React + PokeAPI | Built with React + PokeAPI
</p>
