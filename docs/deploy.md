# Publicación

El sitio está en AWS Amplify Hosting, que lo construye con `amplify.yml`:

- con cada cambio en `main`;
- cada seis horas, cuando el flujo `deploy.yml` se lo pide, para actualizar la agenda;
- cuando alguien hace clic en **Run workflow**, en **Actions > Deploy**.

GitHub ejecuta las revisiones con cada cambio, a la vez que Amplify publica. Si **Deploy** sale en rojo, corrige el problema o deshaz el cambio. Si el build de Amplify falla, queda en línea la versión anterior.

## La primera vez

1. En Amplify, conecta el repositorio y la rama `main`.
2. Escribe la dirección que te da Amplify en `url`, en `src/data/site.yaml`.
3. En Amplify, abre **Hosting > Build settings > Incoming webhooks** y crea uno para `main`.
4. En GitHub, abre **Settings > Secrets and variables > Actions** y guarda esa dirección como `AMPLIFY_WEBHOOK_URL`. Es secreta: quien la tenga puede lanzar builds.

## La agenda dejó de actualizarse

1. Abre la pestaña **Actions** y mira la última ejecución de **Deploy**.
2. ¿No hay ejecuciones recientes? GitHub apaga los flujos programados de los repositorios públicos sin actividad durante 60 días. Haz clic en **Enable workflow**.
3. Si el registro dice `Meetup calendar unavailable` o `Meetup history unavailable`, el sitio usó las copias guardadas en `src/data`. Revisa que la dirección de Meetup en `src/data/site.yaml` siga abriendo.
4. Para actualizar las copias, ejecuta `npm run events:sync` y publica el resultado.

## Deshacer un cambio

Haz clic en **Revert** en el pull request de GitHub y acepta el nuevo. La publicación tarda unos minutos.

## Buscadores

Cada publicación avisa a Bing y a los demás buscadores de [IndexNow](https://www.indexnow.org) qué páginas visitar. Google necesita un paso manual, una sola vez:

1. Agrega el sitio a [Search Console](https://search.google.com/search-console) como prefijo de URL.
2. Copia el código de la opción "Etiqueta HTML" en `googleSiteVerification`, en `src/data/site.yaml`.
3. Después de publicar, envía `/sitemap-index.xml` en **Sitemaps**.
