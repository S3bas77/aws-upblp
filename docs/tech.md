# Tecnología

| Para | Herramienta |
|---|---|
| Páginas estáticas | [Astro](https://docs.astro.build/es) |
| Estilos | [Tailwind CSS](https://tailwindcss.com/docs) 4, con los colores en `src/styles/global.css` |
| Formato y errores comunes | [Biome](https://biomejs.dev/es) |
| Pruebas unitarias y del sitio construido | [Vitest](https://vitest.dev) |
| Pruebas en navegador y accesibilidad | [Playwright](https://playwright.dev) con axe |
| Rendimiento | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el sitio en modo desarrollo, con borradores |
| `npm run build` | Construye el sitio en `dist/` |
| `npm run preview` | Muestra `dist/` |
| `npm run lint` | Revisa el formato y errores comunes |
| `npm run format` | Corrige el formato |
| `npm run check` | Revisa los tipos y el contenido |
| `npm test` | Revisa fechas, agenda, historial, traducciones y fotos |
| `npm run test:site` | Revisa enlaces, títulos, direcciones y datos estructurados en `dist/` |
| `npm run test:e2e` | Abre cada página en computadora y celular, y busca problemas de accesibilidad |
| `npm run lighthouse` | Mide cinco páginas, tres veces cada una |
| `npm run events:sync` | Guarda el calendario y el historial de Meetup. Con `-- --pages`, crea borradores de páginas |
| `npm run photo` | Prepara una foto para el sitio |
| `npm run notify` | Avisa a los buscadores compatibles con IndexNow. Lo ejecuta la publicación |

`test:site`, `test:e2e` y `lighthouse` leen `dist/`, así que ejecuta antes `npm run build`.

## Decisiones

- **Poco JavaScript.** El menú usa el atributo `popover`; las preguntas, `<details>`, y la ventana emergente, `<dialog>`. Mira si el HTML resuelve el problema antes de instalar una librería.
- **El idioma es parte de la dirección.** Español en la raíz e inglés en `/en`. La tabla está en `src/i18n/routes.ts`.
- **El contenido tiene un esquema** en `src/content.config.ts`, `src/lib/site.ts` y `src/lib/history.ts`. Un campo mal escrito detiene la construcción y el mensaje indica el problema.
- **Meetup se lee al construir el sitio, no en el navegador.** Meetup no permite leer su calendario desde otra página, y los proxies públicos fallan. Si Meetup no responde, se usan las copias de `src/data`.
- **El iCal solo trae eventos futuros.** Los pasados salen de la página pública del grupo, que muestra los diez últimos, y de `eventos-pasados.json`.
- **Las versiones son fijas** en `package.json`. Dependabot propone actualizaciones cada mes.
- **`overrides` en `package.json`** fija dos dependencias indirectas en versiones sin vulnerabilidades conocidas. Quítalo cuando Astro las use.

## Límites

Un pull request se bloquea si Lighthouse da menos de 90 en rendimiento o de 95 en las demás categorías, o si axe encuentra algún problema de accesibilidad.
