# Cómo colaborar

Toda persona es bienvenida. Al participar aceptas el [Código de Conducta](CODE_OF_CONDUCT.md).

## Corregir un texto

Abre el archivo en GitHub, haz clic en el lápiz y propón el cambio. La [documentación](docs/README.md) indica qué archivo editar. Si prefieres no tocar archivos, [abre un issue](https://github.com/S3bas77/upb.lp.sbg/issues/new/choose).

## Cambiar el código

1. Lee [docs/tech.md](docs/tech.md) y [docs/structure.md](docs/structure.md).
2. Crea una rama desde `main`.
3. Ejecuta `npm ci` y `npm run dev`.
4. Antes de abrir el pull request, ejecuta las revisiones:

```sh
npm run lint
npm run check
npm test
npm run build
npm run test:site
npm run test:e2e
```

La primera vez, `test:e2e` necesita un navegador: `npx --no-install playwright install chromium`. Para corregir el formato, usa `npm run format`.

GitHub ejecuta las mismas revisiones y Lighthouse, y bloquea el pull request si alguna falla. Para un cambio grande, abre antes un issue y lo conversamos.

## Convenciones

- Lo que leen los visitantes va siempre en español y en inglés.
- La documentación va en español.
- Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/es), con un solo cambio en cada uno:

```
feat(eventos): agrega el taller de Bedrock
fix(preguntas): corrige la edad mínima
```

## Licencia de tu aporte

El código queda con licencia MIT y los textos, con CC BY 4.0. Envía solo fotos que puedas publicar y con permiso de las personas que aparecen.
