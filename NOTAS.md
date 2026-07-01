# Notas de diseño

## Decisiones clave

1. **404 → lista vacía (backend):** La API externa devuelve HTTP 404 cuando ningún personaje coincide con la búsqueda. Lo traduzco a `{ results: [], info: { ... } }` en el servicio, ya que "sin resultados" no es un error del servidor sino una respuesta válida del dominio.

2. **AbortController en todos los fetches:** Tanto en `App` (lista) como en `CharacterDetail` se usa `AbortController` para cancelar peticiones en vuelo cuando el usuario cambia de búsqueda o navega rápido. Evita actualizaciones de estado en componentes desmontados y condiciones de carrera.

3. **Reseteo de página en `handleSearchChange`:** El reset a página 1 ocurre en el manejador del evento de escritura (no en un `useEffect` separado), lo que garantiza que cuando el debounce dispara el fetch, la página ya es 1. Esto elimina la doble petición que produciría un segundo `useEffect`.

4. **Estado de búsqueda/página en `App`:** Al entrar al detalle no se desmonta `App` ni se limpia el estado, por lo que al volver con "Volver al listado" el contexto (búsqueda + página) se preserva automáticamente.

5. **CSS Modules + variables CSS:** No se usa ninguna librería de UI. El diseño es responsive con un `grid` de `auto-fill / minmax`, evitando breakpoints explícitos para la cuadrícula.

## Qué mejoraría con más tiempo

- Agregar caché de respuestas del backend (p. ej. con `node-cache`) para reducir llamadas a la API externa.
- Tests de integración E2E con Playwright para validar la experiencia completa.
- Lazy-loading del componente `CharacterDetail` con `React.lazy` + `Suspense`.
- Añadir filtros adicionales (por estado, especie) usando los parámetros que admite la API.
