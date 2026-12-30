# Adaptar el proyecto

Otros AWS Student Builder Groups pueden usar este sitio como base. Necesitas una cuenta de GitHub.

## 1. Copia el código

Crea un repositorio con **Fork** y nómbralo `<usuario>.github.io`. En **Settings > Pages**, elige **GitHub Actions** como origen.

## 2. Cambia los datos

| Qué | Dónde |
|---|---|
| Dirección del sitio, zona horaria, nombres, universidad, redes y plazos | `src/data/site.yaml` |
| Equipo, eventos, logros, proyectos y preguntas | las carpetas de `src/content/` |
| Fotos | `src/assets/photos/` |

Vacía `src/data/eventos-pasados.json` (deja solo `[]`). Con la dirección de tu grupo de Meetup en `site.yaml`, este comando trae tus eventos:

```sh
npm run events:sync
```

El historial usa la hora de Bolivia. Para otra zona horaria, cambia `OFFSET` y `OFFSET_MS` en `src/lib/history.ts`.

Si falta un dato o está mal escrito, el sitio no se construye y el mensaje indica el archivo.

## 3. Cambia los textos

Los textos cortos están en `src/i18n/es.json` y `src/i18n/en.json`, y los largos en `src/content/pages/`. Busca en ambos el nombre de la universidad y de la ciudad.

## 4. Cambia el logo

Reemplaza los archivos de `src/assets/brand/`, `public/logo.png` y `public/apple-touch-icon.png`. La [guía visual](visual.md) explica dónde se usa cada uno. Quita también lo que menciona [NOTICE.md](../NOTICE.md): las licencias no cubren los logos ni las fotos.

## 5. Antes de publicar

- Crea tu propia `indexNowKey` en `src/data/site.yaml`, con `openssl rand -hex 16`.
- Pon tus nombres y contactos en `README.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` y `.github/CODEOWNERS`.
- Conserva los avisos de derechos de autor de `LICENSE` y agrega el tuyo.
- Ejecuta las revisiones de [CONTRIBUTING.md](../CONTRIBUTING.md).
