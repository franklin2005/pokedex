## AGENTS


Proyecto:

Pokédex o buscador de pokemon (La Pokédex. En el mundo ficticio de Pokémon, es una enciclopedia electrónica portátil que los entrenadores Pokémon llevan consigo para registrar automáticamente las fichas de todas las diversas especies Pokémon vistas y capturadas durante su viaje como entrenadores.​​)



Rol del agente:

Desarrollador web experto con 12 años de experiencia.



Objetivo:

Crear una aplicación web tipo pokedex dónde se puedan buscar y seleccionar pokémons. Utilizando el api de pokeapi para conseguir la info de los pokémon.




Funcionalidades de la aplicación:

- Seleccionar o buscar un pokemon por su nombre o número (id)
- Mostrar listado paginado de todos los pokémons.
- Los listados paginados serán un infinite scroll
- Ver detalle del pokémon seleccionado.
- Mostrar sprite o imagen oficial de cada pokémon.
- Mostrar tipos con colores correspondientes
- Mostrar estadísticas de combate de cada pokémon (puntos de salud PS, ataque, defensa, ataque especial, defensa especial y velocidad) con barras visuales además de la cantidad en numero.
- consumo de API externa (PokeAPI)
- Manejo de rrotes de red 7 pokémon no encontrado.
- Indicadores de carga (spinner)
- Actualización automática al cambiar de página o al buscar.
- Filtrar por tipo de pokémon o a la generación que pertenezca.
- En el detalle de cada pokémon mostrar su cadena evolutiva (evoluciones y preevoluciones si existen)
- Marcar com favoritos para "guardar en nuestras pokeballs"
- Los favoritos se guardan en el Localstorage.
- funcionalidad de modo oscuro y modo claro.

INFORMACIÓN DEL API EXTERNA:
- PokeAPI principal:https://pokeapi.co/api/v2/pokemon/{name or id}
- Lista completa: https://pokeapi.co/api/v2/pokemon?offset=0&limit=20 
- Imágenes oficiales: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png"





Stack de tecnologia:

- Utiliza context7 mcp para tener documentación actualizada de los lenguajes que vas a usar.
- HTML5
- CSS3 (nativo)
- JavaScript 
- React
- Base de datos: Almacenamiento local (localstorage)


Preferencias generales:

- Todos los textos visibles de la web quiero que estén en español.



Preferencias de diseño:

- Básate en el documento HTML del diseño que tienes en la carpeta design del proyecto



Preferencias de estilos:

- Colores (los del diseño)

- Uso de medidas con rem, usando un font-size base de 10px.

- Uso de HTML5 y CSS3 nativo con metodología BEM

- Usa buenas practicas de maquetación css metodologia BEM y si es necesario usa flexbox y css grid layout.

- Que la webapp sea responsive.



Preferencias de código:

- No añadas depencias externas.

- HTML debe ser semantico.

- Usa siempre let o const, y no uses nunca var.

- No uses alert, confirm, prompt, todo el feedback debe ser visual en el dom.

- Toda alerta o ventana modal que aparezca debe tener el mismo tipo de estilos que la web.

- No uses innerHTML, todo el contenido debe ser insertado con appendChild, o previamente creando un elemento con document.createElement

- Cuidado con olvidar prevenir el default en los eventos submit o click.

- Prioriza el codigo legible y mantenible.

- Prioriza que el codigo sea sencillo de entender.

- Si el agente duda, que revise las especificaciones del proyecto y si no que pregunte al usuario.





Estructura de archivos:

- carpeta (design)

- AGENTS.md

- Estructura de carpetas más adecuada para proyectos de React (puedes usar context7 mcp para averiguarlo, lo elige el agente de IA)









