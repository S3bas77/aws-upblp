# Editar textos, números y enlaces

| Qué | Dónde |
|---|---|
| Redes, correo, dirección, plazos y ventana emergente | `src/data/site.yaml` |
| Eventos pasados | `src/data/eventos-pasados.json` |
| Números de la comunidad (`facts`), títulos, botones y Road to Certification | `src/i18n/es.json` y `src/i18n/en.json` |
| Preguntas frecuentes | `src/content/faq/` |
| Premios y logros | `src/content/highlights/` |
| Proyectos abiertos | `src/content/projects/` |
| Nosotros, Código de Conducta, Privacidad y Términos | `src/content/pages/` |

- Cambia siempre los dos idiomas. `npm test` falla si falta un texto en uno de ellos.
- El sitio completa lo que está entre llaves, como `{date}`. No lo borres.
- Los números de la comunidad también están en `src/content/pages/about`.
- Cuando cambies un archivo de `src/content/pages`, actualiza su fecha en `updated`.
- Una pregunta con `onHome: true` también aparece en la portada.
- Un logro necesita una foto y un `source`, con el nombre y el enlace de quien lo publicó.
- Un proyecto sin `image` recibe un mosaico con su `icon`. Los nombres están en `src/lib/shapes.ts`.
