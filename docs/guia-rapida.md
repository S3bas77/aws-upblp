# Guía rápida

Antes de cualquier comando, abre la carpeta del proyecto y ejecuta `nvm use 26`.

## Eventos

**Próximos.** Publícalos en Meetup. El sitio lee el calendario cada seis horas y los muestra solo.

**Cambios.** Edita el evento en Meetup. Para verlo antes de seis horas, en GitHub ve a Actions → Deploy → Run workflow.

**Road to Certification.** Sus fechas y horas están en `src/data/road-to-certification.yaml`, no en Meetup. Si algo cambia, edita ese archivo y también el evento de Meetup. Cada fecha enlaza sola al evento de ese día mientras su título diga "Road to Certification". Las sesiones se marcan en morado al terminar.

**Pasados.** Al terminar, pasan solos a "Pasados". Meetup solo publica los diez últimos, así que guarda el historial una vez al mes:

```sh
npm run events:sync
```

El comando agrega los eventos nuevos a `src/data/eventos-pasados.json` y no cambia lo que ya escribiste. Para agregar uno a mano, copia un bloque dentro de los corchetes:

```json
{
  "titulo": "Nombre del evento",
  "fecha": "2026-06-15",
  "inicio": "19:00",
  "fin": "21:00",
  "lugar": "UPB, La Paz",
  "inscritos": 40,
  "enlace": "https://www.meetup.com/aws-sbg-at-bolivian-private-university-campus-fernando/events/NUMERO/"
}
```

- Separa los bloques con una coma. El orden no importa: el sitio los ordena por fecha.
- Para un evento virtual escribe `"lugar": "En línea"`.
- `inscritos` es opcional. Si dura varios días, agrega `"fechaFin": "2026-06-17"`.

## Ocultar un evento pasado

Bórralo de `eventos-pasados.json` y agrega el código final de su enlace a `hiddenMeetupIds`, en `src/data/site.yaml`.

## Fotos

1. Copia las fotos a su carpeta. Sirven JPG, JPEG, PNG y WebP, con cualquier nombre. Las HEIC de iPhone conviértelas antes a JPG.
2. Ejecuta `npm run photo`. Reduce las grandes y borra la ubicación que guarda el celular.

| Carpeta | Dónde aparece |
|---|---|
| `src/assets/photos/community-day-bolivia-2026` | Santa Cruz, 29 de agosto |
| `src/assets/photos/student-community-day-bolivia-2026` | Cochabamba, 10 de octubre |
| `src/assets/photos/community-leadership-summit-2026` | Bogotá, 12 y 13 de noviembre |
| `src/assets/photos/road-to-certification` | Encabezado de "Certificación" (usa la primera) |
| `src/content/gallery` | "La comunidad en fotos", en la portada |

Con dos o más fotos, la carpeta se muestra como carrusel, en orden alfabético. Publica solo fotos de personas que dieron su permiso.

## Capturas de la guía de Builder Center

Guárdalas en `src/assets/photos/guia-builder-center` con el nombre de su paso: `cuenta-1.png` a `cuenta-6.png`, `verificacion-1.png` a `verificacion-6.png` y `premio-1.png` a `premio-3.png`. Para una segunda captura en el mismo paso, agrega una `b`: `verificacion-4b.png`. Aparecen solas debajo de cada paso. Tapa antes, con un cuadro sólido, los nombres, correos, alias, fechas y códigos.

## Formulario del Road to Certification

El formulario propio guarda cada inscripción en Google Sheets. Los pasos para conectarlo, cambiarlo o cerrarlo están en [formulario.md](formulario.md).

## Enlaces, números y textos

- Redes, correo y ventana emergente: `src/data/site.yaml`.
- Números de la comunidad (`facts`) y textos: `src/i18n/es.json` y `src/i18n/en.json`. Cambia los dos.

## Ver los cambios

```sh
npm run dev
```
