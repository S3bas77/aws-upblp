# Estructura

```
src/
  assets/
    brand/               logos
    certs/               insignias de certificación
    fonts/               tipografía de las imágenes para redes
    photos/<carpeta>/    fotos de los viajes y del Road to Certification
  content/
    events/<dirección>/  event.yaml, es.md, en.md y fotos
    team/                un .yaml y una foto por persona
    highlights/          premios y logros, con fotos
    projects/            proyectos abiertos
    gallery/             fotos del carrusel de la portada
    faq/                 una pregunta por archivo
    pages/               nosotros, conducta, privacidad y términos
  data/
    site.yaml            dirección, nombres, redes, plazos y ventana emergente
    eventos-pasados.json historial de eventos
    meetup-snapshot.json copia del calendario de Meetup
  i18n/                  textos cortos y la tabla de direcciones
  pages/                 un archivo por dirección, sin lógica
  views/                 el contenido de cada página, en los dos idiomas
  components/            piezas reutilizables
  layouts/Base.astro     estructura común y metadatos
  lib/                   reglas: agenda, historial, fechas, iconos, imágenes
  styles/global.css      colores, tipografías y estilos base
  content.config.ts      campos de cada tipo de contenido
scripts/                 comandos de ayuda
tests/unit               reglas de src/lib y traducciones
tests/site               el HTML de dist/
tests/e2e                navegación y accesibilidad en un navegador
```

## Cómo se arma una página

`src/pages/eventos.astro` solo define el idioma y llama a `src/views/Events.astro`. La vista toma los datos de `src/lib` y los textos de `src/i18n`, y usa `src/layouts/Base.astro` para el título, la descripción y los metadatos.

## Agregar una página

1. Agrega la dirección en los dos idiomas en `src/i18n/routes.ts`.
2. Agrega los textos en `src/i18n/es.json` y `src/i18n/en.json`.
3. Crea la vista en `src/views` y los dos archivos en `src/pages` y `src/pages/en`.
4. Agrega el título de la imagen para redes en `src/pages/og/[...path].png.ts`.

Las pruebas de accesibilidad y de enlaces encuentran solas las páginas nuevas.
